<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Metodo no permitido']);
    exit;
}

$action = (string)($_POST['action'] ?? 'save_config');

$latRaw = $_POST['lat'] ?? null;
$lonRaw = $_POST['lon'] ?? null;
$locationNameRaw = $_POST['locationName'] ?? null;
$postedHorizonSvg = trim((string)($_POST['currentHorizonSvg'] ?? ''));
$postedHorizonOffset = $_POST['horizonOffset'] ?? null;
$postedFocalPreset = trim((string)($_POST['focalPreset'] ?? 'na'));
$postedVisualizationSettings = $_POST['visualizationSettings'] ?? null;

$normalizeHorizonSvg = static function (string $value): string {
    $value = trim($value);
    return $value === '' ? 'default.svg' : $value;
};

$normalizeFocalPreset = static function (string $value): string {
    return in_array($value, ['na', '16mm', '35mm', '50mm', '200mm'], true) ? $value : 'na';
};

$normalizeHorizonOffset = static function ($value, float $fallback = 18.0): float {
    $parsed = is_numeric($value) ? (float)$value : $fallback;
    if (!is_finite($parsed)) {
        $parsed = $fallback;
    }
    if ($parsed < -40.0) $parsed = -40.0;
    if ($parsed > 40.0) $parsed = 40.0;
    return round($parsed, 2);
};
$normalizeVisualizationSettings = static function ($value, array $fallback): array {
    $defaults = [
        'gcMarkers' => true,
        'sunMarkers' => true,
        'sunPath' => true,
        'moonMarkers' => true,
        'moonPath' => true,
        'vlMarkers' => true,
        'mwPath' => true,
        'mwImage' => true,
        'autoSpeed' => true,
    ];
    $source = $fallback;
    if (is_string($value) && trim($value) !== '') {
        $decoded = json_decode($value, true);
        if (is_array($decoded)) {
            $source = $decoded;
        }
    } elseif (is_array($value)) {
        $source = $value;
    }

    $normalized = $defaults;
    foreach ($defaults as $key => $defaultValue) {
        if (array_key_exists($key, $fallback)) {
            $normalized[$key] = (bool)$fallback[$key];
        }
        if (is_array($source) && array_key_exists($key, $source)) {
            $normalized[$key] = (bool)$source[$key];
        }
    }
    return $normalized;
};
$lat = null;
$lon = null;
$locationName = trim((string)$locationNameRaw);
if (function_exists('mb_strlen') && function_exists('mb_substr')) {
    if (mb_strlen($locationName) > 80) {
        $locationName = mb_substr($locationName, 0, 80);
    }
} elseif (strlen($locationName) > 80) {
    $locationName = substr($locationName, 0, 80);
}

$configPath = __DIR__ . '/config.json';
$current = [
    'locationName' => 'A Coruña',
    'lat' => 43.37,
    'lon' => -8.41,
    'horizonSvg' => 'default.svg',
    'horizonOffset' => 18,
    'visualizationSettings' => [
        'gcMarkers' => true,
        'sunMarkers' => true,
        'sunPath' => true,
        'moonMarkers' => true,
        'moonPath' => true,
        'vlMarkers' => true,
        'mwPath' => true,
        'mwImage' => true,
        'autoSpeed' => true,
    ],
    'focalPreset' => 'na',
    'favorites' => [],
];

if (is_file($configPath)) {
    $json = json_decode((string)file_get_contents($configPath), true);
    if (is_array($json)) {
        $current = array_merge($current, $json);
    }
}

$favorites = [];
if (isset($current['favorites']) && is_array($current['favorites'])) {
    foreach ($current['favorites'] as $favorite) {
        if (!is_array($favorite)) continue;
        $favoriteName = trim((string)($favorite['locationName'] ?? ''));
        $favoriteLat = isset($favorite['lat']) ? (float)$favorite['lat'] : null;
        $favoriteLon = isset($favorite['lon']) ? (float)$favorite['lon'] : null;
        $favoriteHorizonSvg = $normalizeHorizonSvg((string)($favorite['horizonSvg'] ?? ''));
        $favoriteHorizonOffset = $normalizeHorizonOffset($favorite['horizonOffset'] ?? null, $normalizeHorizonOffset($current['horizonOffset'] ?? 18));
        if ($favoriteName === '' || !is_float($favoriteLat) || !is_float($favoriteLon)) continue;
        if ($favoriteLat < -90 || $favoriteLat > 90 || $favoriteLon < -180 || $favoriteLon > 180) continue;
        $favorites[] = [
            'locationName' => $favoriteName,
            'lat' => round($favoriteLat, 6),
            'lon' => round($favoriteLon, 6),
            'horizonSvg' => $favoriteHorizonSvg !== '' ? $favoriteHorizonSvg : 'default.svg',
            'horizonOffset' => $favoriteHorizonOffset,
        ];
    }
}

$focalPreset = $normalizeFocalPreset($postedFocalPreset);
$currentHorizonOffset = $normalizeHorizonOffset($current['horizonOffset'] ?? 18);
$horizonOffset = $normalizeHorizonOffset($postedHorizonOffset, $currentHorizonOffset);
$currentVisualizationSettings = $normalizeVisualizationSettings($current['visualizationSettings'] ?? null, $current['visualizationSettings'] ?? []);
$visualizationSettings = $normalizeVisualizationSettings($postedVisualizationSettings, $currentVisualizationSettings);
$current['visualizationSettings'] = $currentVisualizationSettings;

if ($action === 'delete_favorite') {
    if ($locationName === '') {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Indica qué favorita deseas eliminar']);
        exit;
    }

    $beforeCount = count($favorites);
    $favorites = array_values(array_filter($favorites, static function (array $favorite) use ($locationName): bool {
        return strcasecmp((string)($favorite['locationName'] ?? ''), $locationName) !== 0;
    }));

    if (count($favorites) === $beforeCount) {
        http_response_code(404);
        echo json_encode(['ok' => false, 'error' => 'No se encontró la favorita indicada']);
        exit;
    }

    $current['favorites'] = $favorites;
    $encodedFavorites = json_encode($current, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($encodedFavorites === false || file_put_contents($configPath, $encodedFavorites . "\n") === false) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'No se pudo eliminar la favorita']);
        exit;
    }

    echo json_encode(['ok' => true, 'config' => $current], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (!is_numeric($latRaw) || !is_numeric($lonRaw)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Lat/Lon invalidas']);
    exit;
}

$lat = (float)$latRaw;
$lon = (float)$lonRaw;
if ($locationName === '') {
    $locationName = 'A Coruña';
}

if ($lat < -90 || $lat > 90 || $lon < -180 || $lon > 180) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Rangos de coordenadas invalidos']);
    exit;
}

if ($action === 'save_favorite') {
    $favoriteHorizonSvg = $normalizeHorizonSvg((string)$current['horizonSvg']);
    $hasUploadedHorizon = isset($_FILES['horizonSvg']) && is_array($_FILES['horizonSvg']) && ($_FILES['horizonSvg']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
    if ($hasUploadedHorizon) {
        $upload = $_FILES['horizonSvg'];
        if (($upload['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'Error al subir el SVG']);
            exit;
        }

        $tmpPath = (string)($upload['tmp_name'] ?? '');
        $original = (string)($upload['name'] ?? 'horizon.svg');
        $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
        if ($ext !== 'svg') {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'El fichero debe ser SVG']);
            exit;
        }

        $raw = (string)file_get_contents($tmpPath);
        if (stripos($raw, '<svg') === false) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'Contenido SVG invalido']);
            exit;
        }

        $safeBase = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename($original));
        if (!is_string($safeBase) || $safeBase === '') {
            $safeBase = 'horizon.svg';
        }

        $uploadDir = __DIR__ . '/uploads';
        if (!is_dir($uploadDir) && !mkdir($uploadDir, 0775, true) && !is_dir($uploadDir)) {
            http_response_code(500);
            echo json_encode(['ok' => false, 'error' => 'No se pudo crear el directorio de subida']);
            exit;
        }

        $targetName = 'horizon_' . date('Ymd_His') . '_' . $safeBase;
        $targetPath = $uploadDir . '/' . $targetName;

        if (!move_uploaded_file($tmpPath, $targetPath)) {
            http_response_code(500);
            echo json_encode(['ok' => false, 'error' => 'No se pudo guardar el SVG']);
            exit;
        }

        $favoriteHorizonSvg = 'uploads/' . $targetName;
    } elseif ($postedHorizonSvg !== '') {
        $favoriteHorizonSvg = $normalizeHorizonSvg($postedHorizonSvg);
    }

    $updated = false;
    foreach ($favorites as &$favorite) {
        if (strcasecmp($favorite['locationName'], $locationName) === 0) {
            $favorite['lat'] = round($lat, 6);
            $favorite['lon'] = round($lon, 6);
            $favorite['horizonSvg'] = $favoriteHorizonSvg;
            $favorite['horizonOffset'] = $horizonOffset;
            $updated = true;
            break;
        }
    }
    unset($favorite);
    if (!$updated) {
        $favorites[] = [
            'locationName' => $locationName,
            'lat' => round($lat, 6),
            'lon' => round($lon, 6),
            'horizonSvg' => $hasUploadedHorizon ? $favoriteHorizonSvg : 'default.svg',
            'horizonOffset' => $horizonOffset,
        ];
    }

    $current['favorites'] = $favorites;
    $encodedFavorites = json_encode($current, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($encodedFavorites === false || file_put_contents($configPath, $encodedFavorites . "\n") === false) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'No se pudo guardar la favorita']);
        exit;
    }

    echo json_encode(['ok' => true, 'config' => $current], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$horizonSvg = is_string($current['horizonSvg'] ?? null) ? $current['horizonSvg'] : 'default.svg';
if ($horizonSvg === '') {
    $horizonSvg = 'default.svg';
}

if (isset($_FILES['horizonSvg']) && is_array($_FILES['horizonSvg']) && ($_FILES['horizonSvg']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
    $upload = $_FILES['horizonSvg'];
    if (($upload['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Error al subir el SVG']);
        exit;
    }

    $tmpPath = (string)($upload['tmp_name'] ?? '');
    $original = (string)($upload['name'] ?? 'horizon.svg');
    $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
    if ($ext !== 'svg') {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'El fichero debe ser SVG']);
        exit;
    }

    $raw = (string)file_get_contents($tmpPath);
    if (stripos($raw, '<svg') === false) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Contenido SVG invalido']);
        exit;
    }

    $safeBase = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename($original));
    if (!is_string($safeBase) || $safeBase === '') {
        $safeBase = 'horizon.svg';
    }

    $uploadDir = __DIR__ . '/uploads';
    if (!is_dir($uploadDir) && !mkdir($uploadDir, 0775, true) && !is_dir($uploadDir)) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'No se pudo crear el directorio de subida']);
        exit;
    }

    $targetName = 'horizon_' . date('Ymd_His') . '_' . $safeBase;
    $targetPath = $uploadDir . '/' . $targetName;

    if (!move_uploaded_file($tmpPath, $targetPath)) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'No se pudo guardar el SVG']);
        exit;
    }

    $horizonSvg = 'uploads/' . $targetName;
} elseif ($postedHorizonSvg !== '') {
    $horizonSvg = $normalizeHorizonSvg($postedHorizonSvg);
}

$newConfig = [
    'locationName' => $locationName,
    'lat' => round($lat, 6),
    'lon' => round($lon, 6),
    'horizonSvg' => $horizonSvg,
    'horizonOffset' => $horizonOffset,
    'visualizationSettings' => $visualizationSettings,
    'focalPreset' => $focalPreset,
    'favorites' => $favorites,
];

$encoded = json_encode($newConfig, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
if ($encoded === false || file_put_contents($configPath, $encoded . "\n") === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo guardar config.json']);
    exit;
}

echo json_encode(['ok' => true, 'config' => $newConfig], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
exit;
