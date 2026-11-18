<?php
declare(strict_types=1);
date_default_timezone_set('Europe/Madrid');

$configPath = __DIR__ . '/config.json';
$defaultConfig = [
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
$loadedConfig = $defaultConfig;
if (is_file($configPath)) {
  $rawConfig = json_decode((string)file_get_contents($configPath), true);
  if (is_array($rawConfig)) {
    $loadedConfig = array_merge($loadedConfig, $rawConfig);
  }
}

$lat = isset($loadedConfig['lat']) ? (float)$loadedConfig['lat'] : 43.37;
$lon = isset($loadedConfig['lon']) ? (float)$loadedConfig['lon'] : -8.41;
if ($lat < -90 || $lat > 90) $lat = 43.37;
if ($lon < -180 || $lon > 180) $lon = -8.41;
$locationName = isset($loadedConfig['locationName']) ? trim((string)$loadedConfig['locationName']) : 'A Coruña';
if ($locationName === '') $locationName = 'A Coruña';

// Optional location override from share URL
$queryLatRaw = $_GET['lat'] ?? null;
$queryLonRaw = $_GET['lon'] ?? null;
$queryLat = (is_scalar($queryLatRaw) && is_numeric((string)$queryLatRaw)) ? (float)$queryLatRaw : null;
$queryLon = (is_scalar($queryLonRaw) && is_numeric((string)$queryLonRaw)) ? (float)$queryLonRaw : null;
if ($queryLat !== null && $queryLon !== null && $queryLat >= -90 && $queryLat <= 90 && $queryLon >= -180 && $queryLon <= 180) {
  $lat = $queryLat;
  $lon = $queryLon;
}
$queryLocationName = isset($_GET['loc']) && is_scalar($_GET['loc']) ? trim((string)$_GET['loc']) : '';
if ($queryLocationName !== '') {
  $locationName = substr($queryLocationName, 0, 120);
}
$horizonSvg = is_string($loadedConfig['horizonSvg'] ?? null) ? $loadedConfig['horizonSvg'] : $defaultConfig['horizonSvg'];
if ($horizonSvg === '') {
  $horizonSvg = $defaultConfig['horizonSvg'];
}
$horizonOffset = isset($loadedConfig['horizonOffset']) ? (float)$loadedConfig['horizonOffset'] : (float)$defaultConfig['horizonOffset'];
if (!is_finite($horizonOffset)) {
  $horizonOffset = (float)$defaultConfig['horizonOffset'];
}
$horizonOffset = max(-40.0, min(40.0, $horizonOffset));
$tidesDistanceThresholdKm = isset($loadedConfig['tidesDistanceThresholdKm']) ? (float)$loadedConfig['tidesDistanceThresholdKm'] : 60.0;
if (!is_finite($tidesDistanceThresholdKm)) {
  $tidesDistanceThresholdKm = 60.0;
}
$tidesDistanceThresholdKm = max(0.0, min(500.0, $tidesDistanceThresholdKm));
$defaultVisualizationSettings = is_array($defaultConfig['visualizationSettings'] ?? null) ? $defaultConfig['visualizationSettings'] : [];
$visualizationSettings = $defaultVisualizationSettings;
if (isset($loadedConfig['visualizationSettings']) && is_array($loadedConfig['visualizationSettings'])) {
  foreach ($defaultVisualizationSettings as $key => $defaultValue) {
    if (array_key_exists($key, $loadedConfig['visualizationSettings'])) {
      $visualizationSettings[$key] = (bool)$loadedConfig['visualizationSettings'][$key];
    }
  }
}
$focalPreset = is_string($loadedConfig['focalPreset'] ?? null) ? $loadedConfig['focalPreset'] : $defaultConfig['focalPreset'];
if (!in_array($focalPreset, ['na', '16mm', '35mm', '50mm', '200mm'], true)) {
  $focalPreset = $defaultConfig['focalPreset'];
}
$favorites = [];
if (isset($loadedConfig['favorites']) && is_array($loadedConfig['favorites'])) {
  foreach ($loadedConfig['favorites'] as $favorite) {
    if (!is_array($favorite)) continue;
    $favoriteName = trim((string)($favorite['locationName'] ?? ''));
    $favoriteLat = isset($favorite['lat']) ? (float)$favorite['lat'] : null;
    $favoriteLon = isset($favorite['lon']) ? (float)$favorite['lon'] : null;
    if ($favoriteName === '' || !is_float($favoriteLat) || !is_float($favoriteLon)) continue;
    if ($favoriteLat < -90 || $favoriteLat > 90 || $favoriteLon < -180 || $favoriteLon > 180) continue;
    $favoriteHorizonSvg = trim((string)($favorite['horizonSvg'] ?? ''));
    if ($favoriteHorizonSvg === '') {
      $favoriteHorizonSvg = 'default.svg';
    }
    $favoriteHorizonOffset = isset($favorite['horizonOffset']) ? (float)$favorite['horizonOffset'] : (float)$horizonOffset;
    if (!is_finite($favoriteHorizonOffset)) {
      $favoriteHorizonOffset = (float)$horizonOffset;
    }
    $favoriteHorizonOffset = max(-40.0, min(40.0, $favoriteHorizonOffset));
    $favorites[] = [
      'locationName' => $favoriteName,
      'lat' => round($favoriteLat, 6),
      'lon' => round($favoriteLon, 6),
      'horizonSvg' => $favoriteHorizonSvg,
      'horizonOffset' => round($favoriteHorizonOffset, 2),
    ];
  }
}

$tz = new DateTimeZone('Europe/Madrid');

$date = $_GET['date'] ?? date('Y-m-d');
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
    $date = date('Y-m-d');
}

$timeParamRaw = $_GET['t'] ?? 0;
$timeParam = is_scalar($timeParamRaw) ? (int)$timeParamRaw : 0;
$timeParam = max(-420, min(600, $timeParam));
$sliderValue = 1440 + $timeParam;

$current = new DateTimeImmutable($date . ' 12:00:00', $tz);
$prevDate = $current->modify('-1 day')->format('Y-m-d');
$nextDate = $current->modify('+1 day')->format('Y-m-d');
$displayDate = $current->format('d/m/Y');
$astronomyData = buildBodyPositions($date, $lat, $lon);
$bodyPositions = (isset($astronomyData['positions']) && is_array($astronomyData['positions'])) ? $astronomyData['positions'] : [];
$sunInfo = date_sun_info($current->getTimestamp(), $lat, $lon);

// Day slider: today to +2 months
$todayDateObj = new DateTimeImmutable('today', $tz);
$maxDateObj = $todayDateObj->modify('+2 months');
$dayRangeMax = (int)$maxDateObj->diff($todayDateObj)->format('%a');
$dayOffsetSigned = (int)$todayDateObj->diff($current)->format('%r%a');
$dayOffset = max(0, min($dayRangeMax, $dayOffsetSigned));
$dayThumbDate = $current->format('d/m');
$locationUrlParams = [
  'lat' => number_format($lat, 6, '.', ''),
  'lon' => number_format($lon, 6, '.', ''),
  'loc' => $locationName,
];
$prevDateUrl = '?' . http_build_query(array_merge(['date' => $prevDate], $locationUrlParams));
$nextDateUrl = '?' . http_build_query(array_merge(['date' => $nextDate], $locationUrlParams));

function hm($timestamp): string {
    if ($timestamp === false || $timestamp === true || $timestamp === null) return '—';
    return (new DateTimeImmutable('@' . $timestamp))->setTimezone(new DateTimeZone('Europe/Madrid'))->format('H:i');
}
function hmWithOffset($timestamp, string $date): array {
    if ($timestamp === false || $timestamp === true || $timestamp === null) return ['time' => '—', 'nextDay' => false];
    $dtUtc = new DateTimeImmutable('@' . $timestamp);
    $dtLocal = $dtUtc->setTimezone(new DateTimeZone('Europe/Madrid'));
    $dateObj = new DateTimeImmutable($date . ' 00:00:00', new DateTimeZone('Europe/Madrid'));
    $isNextDay = $dtLocal->format('Y-m-d') !== $dateObj->format('Y-m-d');
    return ['time' => $dtLocal->format('H:i'), 'nextDay' => $isNextDay];
}
function hhmmToMinutes(string $hhmm): int {
    if (!preg_match('/^(\d{2}):(\d{2})$/', $hhmm, $m)) return 0;
    return ((int)$m[1]) * 60 + (int)$m[2];
}

function eventMinutes(string $hhmm, bool $nextDay=false): ?int {
  if (!preg_match('/^(\d{2}):(\d{2})$/', $hhmm)) return null;
  $minutes = hhmmToMinutes($hhmm);
  return $nextDay ? $minutes + 1440 : $minutes;
}

function buildBodyPositions(string $date, float $lat, float $lon): array {
  $script = __DIR__ . '/ephemeris.py';
  if (!is_file($script) || !function_exists('shell_exec')) {
    return [];
  }

  $command = 'python3 ' . escapeshellarg($script) . ' ' . escapeshellarg($date) . ' ' . escapeshellarg((string)$lat) . ' ' . escapeshellarg((string)$lon);
  $output = shell_exec($command);
  if (!is_string($output) || trim($output) === '') {
    return [];
  }

  $decoded = json_decode($output, true);
  return is_array($decoded) ? $decoded : [];
}
function minutesToHhmm(int $minutes): string {
    $minutes %= 1440;
    if ($minutes < 0) $minutes += 1440;
    return sprintf('%02d:%02d', intdiv($minutes, 60), $minutes % 60);
}
function addMinutes(string $hhmm, int $delta): string {
    if ($hhmm === '—') return '—';
    return minutesToHhmm(hhmmToMinutes($hhmm) + $delta);
}

function sliderValueForTime(string $hhmm, ?bool $forceNextDay = null): ?int {
  if (!preg_match('/^(\d{2}):(\d{2})$/', $hhmm, $m)) return null;
  $mins = ((int)$m[1]) * 60 + (int)$m[2];
  $isNextDay = $forceNextDay ?? ($mins < 12 * 60);
  $value = $isNextDay ? 1440 + $mins : $mins;
  if ($value < 1020 || $value > 2040) return null;
  return $value;
}

function renderSliderTimeLink(string $hhmm, ?bool $forceNextDay = null): string {
  if ($hhmm === '—') return '—';
  $sliderValue = sliderValueForTime($hhmm, $forceNextDay);
  if ($sliderValue === null) return htmlspecialchars($hhmm, ENT_QUOTES, 'UTF-8');
  return '<a href="#" class="time-jump-link" data-slider-target="' . $sliderValue . '">' . htmlspecialchars($hhmm, ENT_QUOTES, 'UTF-8') . '</a>';
}

function isTimeNextDayInNightFrame(string $hhmm, ?bool $forceNextDay = null): bool {
  $sliderValue = sliderValueForTime($hhmm, $forceNextDay);
  return $sliderValue !== null && $sliderValue >= 1440;
}

function renderNextDayBadge(string $hhmm, ?bool $forceNextDay = null): string {
  if (!isTimeNextDayInNightFrame($hhmm, $forceNextDay)) return '';
  return ' <span class="time-next-day">(+1)</span>';
}

function moonPhaseIllumination(string $date): int {
    $knownNewMoon = strtotime('2000-01-06 18:14:00 UTC');
    $t = strtotime($date . ' 12:00:00 UTC');
    $synodic = 29.53058867;
    $days = ($t - $knownNewMoon) / 86400.0;
    $phase = fmod($days, $synodic);
    if ($phase < 0) $phase += $synodic;
    return (int)round(((1 - cos(2 * M_PI * $phase / $synodic)) / 2) * 100);
}
// --- Astronomical calculations ---

function julianDay(string $date): float {
    [$y, $m, $d] = array_map('intval', explode('-', $date));
    if ($m <= 2) { $y--; $m += 12; }
    $A = intdiv($y, 100);
    $B = 2 - $A + intdiv($A, 4);
    return (float)((int)(365.25 * ($y + 4716)) + (int)(30.6001 * ($m + 1)) + $d + $B) - 1524.5;
}
function gmst0h(float $jd): float {
    $T = ($jd - 2451545.0) / 36525.0;
    $g = 6.697374558 + 2400.0513369 * $T + 0.0000258622 * $T * $T;
    $g = fmod($g, 24.0);
    return $g < 0.0 ? $g + 24.0 : $g;
}
function riseSetUT(float $ra_deg, float $dec_deg, float $lat_deg, float $lon_deg, string $date): array {
    $jd    = julianDay($date);
    $lmst0 = fmod(gmst0h($jd) + $lon_deg / 15.0, 24.0);
    if ($lmst0 < 0.0) $lmst0 += 24.0;
    $ra_h  = $ra_deg / 15.0;
    $cosH0 = -tan(deg2rad($lat_deg)) * tan(deg2rad($dec_deg));
    $n24   = static function (float $h): float {
        $h = fmod($h, 24.0);
        return $h < 0.0 ? $h + 24.0 : $h;
    };
    $transit = $n24(($ra_h - $lmst0) / 1.00273791);
    if (abs($cosH0) > 1.0) return ['rise' => null, 'transit' => $transit, 'set' => null];
    $H0_h = rad2deg(acos($cosH0)) / 15.0;
    return [
        'rise'    => $n24(($ra_h - $H0_h - $lmst0) / 1.00273791),
        'transit' => $transit,
        'set'     => $n24(($ra_h + $H0_h - $lmst0) / 1.00273791),
    ];
}
function utToLocal(float $ut_h, string $date): string {
    $ts = strtotime($date . ' 00:00:00 UTC') + (int)round($ut_h * 3600.0);
    return (new DateTimeImmutable('@' . $ts))->setTimezone(new DateTimeZone('Europe/Madrid'))->format('H:i');
}
function localToUT(string $hhmm, string $date): ?float {
    if ($hhmm === '—') return null;
    $dt = DateTimeImmutable::createFromFormat('Y-m-d H:i', $date . ' ' . $hhmm, new DateTimeZone('Europe/Madrid'));
    if ($dt === false) return null;
    return ($dt->getTimestamp() - strtotime($date . ' 00:00:00 UTC')) / 3600.0;
}
function moonPosition(string $date): array {
    $jd = julianDay($date);
    $T  = ($jd - 2451545.0) / 36525.0;
    $L0 = fmod(218.316 + 481267.881 * $T, 360.0);
    $M  = fmod(134.963 + 477198.867 * $T, 360.0);
    $F  = fmod(93.272  + 483202.017 * $T, 360.0);
    $D  = fmod(297.850 + 445267.111 * $T, 360.0);
    $Mr = deg2rad($M); $Fr = deg2rad($F); $Dr = deg2rad($D);
    $dL = (6893.0*sin($Mr) + 72.0*sin(2.0*$Mr) + 2784.0*sin(2.0*$Dr - $Mr)
           + 2752.0*sin(2.0*$Dr) - 976.0*sin(2.0*$Dr - 2.0*$Mr)) / 3600.0;
    $dB = (5128.0*sin($Fr) + 280.0*sin($Mr + $Fr) + 277.0*sin($Mr - $Fr)) / 3600.0;
    $lambda = fmod($L0 + $dL + 360.0, 360.0);
    $eps    = 23.4393 - 0.0130042 * $T;
    $lr = deg2rad($lambda); $br = deg2rad($dB); $er = deg2rad($eps);
    $ra  = fmod(rad2deg(atan2(cos($er)*sin($lr) - tan($br)*sin($er), cos($lr))) + 360.0, 360.0);
    $dec = rad2deg(asin(sin($br)*cos($er) + cos($br)*sin($er)*sin($lr)));
    return ['ra' => $ra, 'dec' => $dec];
}
function sunDeclination(string $date): float {
    $jd  = julianDay($date);
    $n   = $jd - 2451545.0;
    $L   = fmod(280.460 + 0.9856474 * $n, 360.0);
    $g   = deg2rad(fmod(357.528 + 0.9856003 * $n, 360.0));
    $lam = deg2rad($L + 1.915 * sin($g) + 0.020 * sin(2.0 * $g));
    $eps = deg2rad(23.439 - 0.0000004 * $n);
    return rad2deg(asin(sin($eps) * sin($lam)));
}
function riseAzimuth(float $dec_deg, float $lat_deg): float {
    $c = sin(deg2rad($dec_deg)) / cos(deg2rad($lat_deg));
    $c = max(-1.0, min(1.0, $c));
    return round(rad2deg(acos($c)));
}
function marker360(float $az, string $label, string $time, string $color, int $r=238, string $id=''): string {
    $cx = 320; $cy = 320;
    $a = deg2rad($az - 90.0);
    $x = $cx + $r * cos($a); $y = $cy + $r * sin($a);
    $tx = $cx + ($r + 42) * cos($a); $ty = $cy + ($r + 42) * sin($a);
    $anchor = $x > $cx ? 'start' : 'end';
    if (abs($x - $cx) < 30) $anchor = 'middle';
  $idAttr = $id !== '' ? ' id="' . htmlspecialchars($id, ENT_QUOTES, 'UTF-8') . '"' : '';
  return '<g' . $idAttr . ' class="mark" style="--c:' . $color . '">' .
        '<line x1="' . round($x,1) . '" y1="' . round($y,1) . '" x2="' . round($cx + ($r - 34) * cos($a),1) . '" y2="' . round($cy + ($r - 34) * sin($a),1) . '" />' .
        '<circle cx="' . round($x,1) . '" cy="' . round($y,1) . '" r="8" />' .
        '<text x="' . round($tx,1) . '" y="' . round($ty,1) . '" text-anchor="' . $anchor . '">' . htmlspecialchars($label) . '</text>' .
        '<text x="' . round($tx,1) . '" y="' . (round($ty,1)+16) . '" text-anchor="' . $anchor . '">' . htmlspecialchars($time . ' · Az ' . round($az) . '°') . '</text>' .
        '</g>';
}
function js($value): string {
    return json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}

function coordLabel(float $value, string $positive, string $negative): string {
  $abs = abs($value);
  return number_format($abs, 5, '.', '') . '° ' . ($value >= 0 ? $positive : $negative);
}

function weatherCodeLabel(?int $code): string {
  $map = [
    0 => 'Despejado',
    1 => 'Mayormente despejado',
    2 => 'Parcialmente nuboso',
    3 => 'Cubierto',
    45 => 'Niebla',
    48 => 'Niebla con escarcha',
    51 => 'Llovizna ligera',
    53 => 'Llovizna',
    55 => 'Llovizna intensa',
    56 => 'Llovizna helada ligera',
    57 => 'Llovizna helada intensa',
    61 => 'Lluvia ligera',
    63 => 'Lluvia',
    65 => 'Lluvia intensa',
    66 => 'Lluvia helada ligera',
    67 => 'Lluvia helada intensa',
    71 => 'Nieve ligera',
    73 => 'Nieve',
    75 => 'Nieve intensa',
    77 => 'Granizo',
    80 => 'Chubascos ligeros',
    81 => 'Chubascos',
    82 => 'Chubascos intensos',
    85 => 'Chubascos de nieve ligeros',
    86 => 'Chubascos de nieve intensos',
    95 => 'Tormenta',
    96 => 'Tormenta con granizo ligero',
    99 => 'Tormenta con granizo',
  ];

  if ($code === null) {
    return 'Sin datos';
  }

  return $map[$code] ?? 'Sin datos';
}

function fetchWeatherData(float $lat, float $lon): array {
  $query = http_build_query([
    'latitude' => $lat,
    'longitude' => $lon,
    'timezone' => 'Europe/Madrid',
    'current' => 'temperature_2m,relative_humidity_2m,wind_speed_10m,cloud_cover,weather_code',
    'hourly' => 'temperature_2m,relative_humidity_2m,wind_speed_10m,cloud_cover,cloud_cover_high,cloud_cover_mid,cloud_cover_low,weather_code,precipitation_probability,visibility',
    'forecast_hours' => 80,
  ]);
  $url = 'https://api.open-meteo.com/v1/forecast?' . $query;

  $opts = [
    'http' => [
      'method' => 'GET',
      'timeout' => 3,
      'ignore_errors' => true,
      'header' => "User-Agent: astro-coruna/1.0\r\n",
    ],
  ];
  $ctx = stream_context_create($opts);
  $raw = @file_get_contents($url, false, $ctx);
  if ($raw === false) {
    return [];
  }

  $json = json_decode($raw, true);
  if (!is_array($json)) {
    return [];
  }

  return [
    'current' => (isset($json['current']) && is_array($json['current'])) ? $json['current'] : [],
    'hourly' => (isset($json['hourly']) && is_array($json['hourly'])) ? $json['hourly'] : [],
  ];
}

function buildWeatherForecastByOffset(array $hourly, array $offsetHours): array {
  $times = $hourly['time'] ?? null;
  if (!is_array($times) || $times === []) {
    return [];
  }

  $tz = new DateTimeZone('Europe/Madrid');
  $timeEntries = [];
  foreach ($times as $i => $timeRaw) {
    if (!is_string($timeRaw)) {
      continue;
    }
    $dt = DateTimeImmutable::createFromFormat('Y-m-d\\TH:i', $timeRaw, $tz);
    if ($dt === false) {
      continue;
    }
    $timeEntries[] = ['index' => $i, 'dt' => $dt];
  }

  if ($timeEntries === []) {
    return [];
  }

  $now = new DateTimeImmutable('now', $tz);
  $result = [];
  foreach ($offsetHours as $offset) {
    $target = $now->modify('+' . (int)$offset . ' hours');
    $chosen = null;
    foreach ($timeEntries as $entry) {
      if ($entry['dt'] >= $target) {
        $chosen = $entry;
        break;
      }
    }
    if ($chosen === null) {
      continue;
    }

    $idx = $chosen['index'];
    $tempVal = isset($hourly['temperature_2m'][$idx]) ? (int)round((float)$hourly['temperature_2m'][$idx]) . '°C' : '—';
    $humVal = isset($hourly['relative_humidity_2m'][$idx]) ? (int)round((float)$hourly['relative_humidity_2m'][$idx]) . '%' : '—';
    $windVal = isset($hourly['wind_speed_10m'][$idx]) ? (int)round((float)$hourly['wind_speed_10m'][$idx]) . ' km/h' : '—';
    $cloudVal = isset($hourly['cloud_cover'][$idx]) ? (int)round((float)$hourly['cloud_cover'][$idx]) . '%' : '—';
    $codeVal = isset($hourly['weather_code'][$idx]) ? (int)$hourly['weather_code'][$idx] : null;

    $result[] = [
      'offsetLabel' => '+' . (int)$offset . 'h',
      'timeLabel' => $chosen['dt']->format('d/m H:i'),
      'temperature' => $tempVal,
      'humidity' => $humVal,
      'windSpeed' => $windVal,
      'cloudCover' => $cloudVal,
      'weatherLabel' => weatherCodeLabel($codeVal),
    ];
  }

  return $result;
}

function buildWeatherDetailedForecast(array $hourly): array {
  $times = $hourly['time'] ?? null;
  if (!is_array($times) || $times === []) {
    return [];
  }

  $tz = new DateTimeZone('Europe/Madrid');
  $now = new DateTimeImmutable('now', $tz);
  $nowTime = strtotime($now->format('Y-m-d H:00'));
  
  $result = [];
  foreach ($times as $idx => $timeRaw) {
    if (!is_string($timeRaw)) {
      continue;
    }
    $dt = DateTimeImmutable::createFromFormat('Y-m-d\\TH:i', $timeRaw, $tz);
    if ($dt === false) {
      continue;
    }
    
    $timeTs = strtotime($dt->format('Y-m-d H:i'));
    if ($timeTs < $nowTime) {
      continue;
    }

    $cloudHigh = isset($hourly['cloud_cover_high'][$idx]) ? (int)round((float)$hourly['cloud_cover_high'][$idx]) : 0;
    $cloudMid = isset($hourly['cloud_cover_mid'][$idx]) ? (int)round((float)$hourly['cloud_cover_mid'][$idx]) : 0;
    $cloudLow = isset($hourly['cloud_cover_low'][$idx]) ? (int)round((float)$hourly['cloud_cover_low'][$idx]) : 0;
    $cloudTotal = isset($hourly['cloud_cover'][$idx]) ? (int)round((float)$hourly['cloud_cover'][$idx]) : 0;
    $rainProb = isset($hourly['precipitation_probability'][$idx]) ? (int)round((float)$hourly['precipitation_probability'][$idx]) : 0;
    $humidity = isset($hourly['relative_humidity_2m'][$idx]) ? (int)round((float)$hourly['relative_humidity_2m'][$idx]) : 0;
    $windSpeed = isset($hourly['wind_speed_10m'][$idx]) ? (int)round((float)$hourly['wind_speed_10m'][$idx]) : 0;
    $visibility = isset($hourly['visibility'][$idx]) ? (int)round((float)$hourly['visibility'][$idx] / 1000) : 0;
    
    $result[] = [
      'time' => $dt->format('H:i'),
      'cloudHigh' => $cloudHigh,
      'cloudMid' => $cloudMid,
      'cloudLow' => $cloudLow,
      'cloudTotal' => $cloudTotal,
      'rainProb' => $rainProb,
      'humidity' => $humidity,
      'windSpeed' => $windSpeed,
      'visibility' => $visibility,
    ];
  }

  return array_slice($result, 0, 14);
}

// --- Golden hour & tidal helpers ---

function sunPosition(string $date): array {
    $jd  = julianDay($date);
    $n   = $jd - 2451545.0;
    $L   = fmod(280.460 + 0.9856474 * $n, 360.0);
    $g   = deg2rad(fmod(357.528 + 0.9856003 * $n, 360.0));
    $lam = deg2rad($L + 1.915 * sin($g) + 0.020 * sin(2.0 * $g));
    $eps = deg2rad(23.439 - 0.0000004 * $n);
    $dec = rad2deg(asin(sin($eps) * sin($lam)));
    $ra  = fmod(rad2deg(atan2(cos($eps) * sin($lam), cos($lam))) + 360.0, 360.0);
    return ['ra' => $ra, 'dec' => $dec];
}

function goldenHourTimes(float $lat, float $lon, string $date): array {
    $sun  = sunPosition($date);
    $jd   = julianDay($date);
    $lmst0 = fmod(gmst0h($jd) + $lon / 15.0, 24.0);
    if ($lmst0 < 0.0) $lmst0 += 24.0;
    $ra_h = $sun['ra'] / 15.0;
    $dec  = $sun['dec'];
    $n24  = static function (float $h): float {
        $h = fmod($h, 24.0);
        return $h < 0.0 ? $h + 24.0 : $h;
    };
    // Hour angle when sun crosses 6° elevation (golden hour boundary)
    $cosH6 = (sin(deg2rad(6.0)) - sin(deg2rad($lat)) * sin(deg2rad($dec))) /
              (cos(deg2rad($lat)) * cos(deg2rad($dec)));
    // Hour angle when sun crosses −0.833° (sunrise/sunset)
    $cosH0 = (sin(deg2rad(-0.833)) - sin(deg2rad($lat)) * sin(deg2rad($dec))) /
              (cos(deg2rad($lat)) * cos(deg2rad($dec)));
    if (abs($cosH6) > 1.0 || abs($cosH0) > 1.0) {
        return ['morningStart' => '—', 'morningEnd' => '—', 'eveningStart' => '—', 'eveningEnd' => '—'];
    }
    $H6_h = rad2deg(acos($cosH6)) / 15.0;
    $H0_h = rad2deg(acos($cosH0)) / 15.0;
    return [
        'morningStart' => utToLocal($n24(($ra_h - $H0_h - $lmst0) / 1.00273791), $date), // sunrise
        'morningEnd'   => utToLocal($n24(($ra_h - $H6_h - $lmst0) / 1.00273791), $date), // sun at 6°↑
        'eveningStart' => utToLocal($n24(($ra_h + $H6_h - $lmst0) / 1.00273791), $date), // sun at 6°↓
        'eveningEnd'   => utToLocal($n24(($ra_h + $H0_h - $lmst0) / 1.00273791), $date), // sunset
    ];
}

function fetchTidalDataOpenMeteo(float $lat, float $lon, string $date): array {
    $query = http_build_query([
        'latitude'    => $lat,
        'longitude'   => $lon,
        'timezone'    => 'Europe/Madrid',
        'minutely_15' => 'sea_level_height_msl',
        'start_date'  => $date,
        'end_date'    => $date,
    ]);
    $url  = 'https://marine-api.open-meteo.com/v1/marine?' . $query;
    $opts = [
        'http' => [
            'method'        => 'GET',
            'timeout'       => 5,
            'ignore_errors' => true,
            'header'        => "User-Agent: astro-app/1.0\r\n",
        ],
    ];
    $raw = @file_get_contents($url, false, stream_context_create($opts));
    if ($raw === false) return [];
    $json = json_decode($raw, true);
    if (!is_array($json) || !isset($json['minutely_15']['time'], $json['minutely_15']['sea_level_height_msl'])) return [];
    return $json['minutely_15'];
}

function detectTidalExtremes(array $minutelyData): array {
    $times   = $minutelyData['time'] ?? [];
    $heights = $minutelyData['sea_level_height_msl'] ?? [];
    $n = count($times);
    if ($n < 12 || count($heights) !== $n) return ['high' => [], 'low' => []];

    // 3-point smoothing to reduce noise
    $sm = $heights;
    for ($i = 1; $i < $n - 1; $i++) {
        $sm[$i] = ($heights[$i - 1] + $heights[$i] + $heights[$i + 1]) / 3.0;
    }

    // Local extrema with minimum ~2-hour separation (8 points × 15 min)
    $minSep      = 8;
    $lastHighIdx = -$minSep;
    $lastLowIdx  = -$minSep;
    $highs = [];
    $lows  = [];
    $tz = new DateTimeZone('Europe/Madrid');

    for ($i = 1; $i < $n - 1; $i++) {
        $isHigh = $sm[$i] >= $sm[$i - 1] && $sm[$i] >= $sm[$i + 1];
        $isLow  = $sm[$i] <= $sm[$i - 1] && $sm[$i] <= $sm[$i + 1];

        if ($isHigh && ($i - $lastHighIdx) >= $minSep) {
            // Refine to actual sample peak in ±2 points
            $pk = $i;
            for ($j = max(0, $i - 2); $j <= min($n - 1, $i + 2); $j++) {
                if ($heights[$j] > $heights[$pk]) $pk = $j;
            }
            $dt = new DateTimeImmutable($times[$pk], $tz);
            $highs[] = ['time' => $dt->format('H:i'), 'height' => round((float)$heights[$pk], 2)];
            $lastHighIdx = $i;
        } elseif ($isLow && ($i - $lastLowIdx) >= $minSep) {
            $tr = $i;
            for ($j = max(0, $i - 2); $j <= min($n - 1, $i + 2); $j++) {
                if ($heights[$j] < $heights[$tr]) $tr = $j;
            }
            $dt = new DateTimeImmutable($times[$tr], $tz);
            $lows[] = ['time' => $dt->format('H:i'), 'height' => round((float)$heights[$tr], 2)];
            $lastLowIdx = $i;
        }
    }
    return ['high' => $highs, 'low' => $lows];
}

  function haversineKm(float $lat1, float $lon1, float $lat2, float $lon2): float {
    $earthRadiusKm = 6371.0;
    $dLat = deg2rad($lat2 - $lat1);
    $dLon = deg2rad($lon2 - $lon1);
    $a = sin($dLat / 2) ** 2
      + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * sin($dLon / 2) ** 2;
    $c = 2 * atan2(sqrt($a), sqrt(max(0.0, 1.0 - $a)));
    return $earthRadiusKm * $c;
  }

  function nearestPortInfo(float $lat, float $lon): array {
    // Major Spanish ports with approximate coordinates
    static $ports = [
        ['A Coruña',       43.366, -8.412],
        ['Ferrol',         43.483, -8.234],
        ['Viveiro',        43.660, -7.597],
        ['Ribadeo',        43.538, -7.040],
        ['Vigo',           42.237, -8.719],
        ['Pontevedra',     42.429, -8.648],
        ['Marín',          42.399, -8.700],
        ['Vilagarcía',     42.592, -8.766],
        ['Ribeira',        42.557, -8.991],
        ['Muros',          42.779, -9.063],
        ['Corcubión',      42.942, -9.194],
        ['Camariñas',      43.125, -9.180],
        ['Malpica',        43.328, -8.814],
        ['Muxía',          43.104, -9.218],
        ['Santander',      43.462, -3.810],
        ['Bilbao',         43.363, -3.041],
        ['San Sebastián',  43.325, -1.983],
        ['Gijón',          43.545, -5.664],
        ['Avilés',         43.555, -5.923],
        ['Huelva',         37.263, -6.961],
        ['Cádiz',          36.525, -6.285],
        ['Málaga',         36.707, -4.419],
        ['Almería',        36.834, -2.452],
        ['Cartagena',      37.600, -0.990],
        ['Valencia',       39.453, -0.326],
        ['Barcelona',      41.380,  2.170],
        ['Las Palmas GC',  28.099, -15.417],
        ['Sta. Cruz T.',   28.463, -16.253],
        ['Palma',          39.559,  2.643],
        ['Mahón',          39.888,  4.265],
    ];
      $best = ['name' => '', 'distanceKm' => PHP_FLOAT_MAX];
    foreach ($ports as [$name, $plat, $plon]) {
        $distanceKm = haversineKm($lat, $lon, $plat, $plon);
        if ($distanceKm < $best['distanceKm']) {
          $best = ['name' => $name, 'distanceKm' => $distanceKm];
        }
    }
    return $best;
}

function tideCoeffLabel(float $range): string {
    // Coeficiente aproximado escala española (0–120), ref. rango de marea máximo en MSL ≈ 4.0 m
    $coef = (int)round(min(120, max(5, ($range / 4.0) * 120)));
    if ($coef >= 85)      $label = 'muy alto';
    elseif ($coef >= 65)  $label = 'alto';
    elseif ($coef >= 45)  $label = 'moderado';
    else                  $label = 'bajo';
    return $coef . ' (' . $label . ')';
}

$sunrise = hm($sunInfo['sunrise'] ?? null);
$sunset = hm($sunInfo['sunset'] ?? null);
$astroEnd = hm($sunInfo['astronomical_twilight_end'] ?? null);
$astroBegin = hm($sunInfo['astronomical_twilight_begin'] ?? null);
// Moon
$moonRise = isset($astronomyData['moonRise']) && is_string($astronomyData['moonRise']) ? $astronomyData['moonRise'] : '—';
$moonSet = isset($astronomyData['moonSet']) && is_string($astronomyData['moonSet']) ? $astronomyData['moonSet'] : '—';
$moonRiseNextDay = isset($astronomyData['moonRiseNextDay']) ? (bool)$astronomyData['moonRiseNextDay'] : false;
$moonSetNextDay = isset($astronomyData['moonSetNextDay']) ? (bool)$astronomyData['moonSetNextDay'] : false;
if ($moonRise === '—' || $moonSet === '—') {
  $moonPos   = moonPosition($date);
  $moonTimes = riseSetUT($moonPos['ra'], $moonPos['dec'], $lat, $lon, $date);
  if ($moonRise === '—') {
    $moonRise = ($moonTimes['rise'] !== null) ? utToLocal($moonTimes['rise'], $date) : '—';
  }
  if ($moonSet === '—') {
    $moonSet = ($moonTimes['set']  !== null) ? utToLocal($moonTimes['set'],  $date) : '—';
  }
  if ($moonRise !== '—') {
    $moonRiseNextDay = false;
  }
  if ($moonSet !== '—' && $moonRise !== '—') {
    $setMin = hhmmToMinutes($moonSet);
    $riseMin = hhmmToMinutes($moonRise);
    $moonSetNextDay = $setMin < $riseMin;
  }
}
$moonIllumination = moonPhaseIllumination($date);

$moonRiseEventMinutes = eventMinutes($moonRise, $moonRiseNextDay);
$moonSetEventMinutes = eventMinutes($moonSet, $moonSetNextDay);
$moonRiseFirst = true;
if ($moonRiseEventMinutes !== null && $moonSetEventMinutes !== null) {
  $moonRiseFirst = $moonRiseEventMinutes <= $moonSetEventMinutes;
}

// Dark window boundaries in UT hours
$astroEnd_ut   = localToUT($astroEnd,   $date);
$astroBegin_ut = localToUT($astroBegin, $date);

// Galactic Center: RA 17h45m40s = 266.405°, Dec -29°00' = -29.007°
$gcTimes    = riseSetUT(266.405, -29.007, $lat, $lon, $date);
$gcRise_ut  = $gcTimes['rise'];
$gcTrans_ut = $gcTimes['transit'];
$gcSet_ut   = $gcTimes['set'];
$gcRise = ($gcRise_ut !== null) ? utToLocal($gcRise_ut, $date) : '—';

// GC set is capped to astronomical twilight begin (sky brightens before geometric set)
if ($gcSet_ut !== null && $astroBegin_ut !== null) {
    $gcSet = utToLocal(min($gcSet_ut, $astroBegin_ut), $date);
} else {
    $gcSet = ($gcSet_ut !== null) ? utToLocal($gcSet_ut, $date) : ($astroBegin ?? '—');
}

// Best window: transit ± 1h, capped to dark window
// Use "night frame" (morning hours < 12 are shifted +24 for correct comparison)
$nf = static function (float $h): float { return $h < 12.0 ? $h + 24.0 : $h; };
if ($gcTrans_ut !== null) {
    $tn = $nf($gcTrans_ut);
    $bs = $tn - 1.0;
    $be = $tn + 1.0;
    if ($gcRise_ut    !== null) $bs = max($bs, $nf($gcRise_ut));
    if ($astroEnd_ut  !== null) $bs = max($bs, $nf($astroEnd_ut));
    if ($astroBegin_ut !== null) $be = min($be, $nf($astroBegin_ut));
    $gcBest = utToLocal($bs > 24.0 ? $bs - 24.0 : $bs, $date)
            . ' – '
            . utToLocal($be > 24.0 ? $be - 24.0 : $be, $date);
} else {
    $gcBest = '—';
}

// Milky Way: representative point at Sgr/Sco boundary (rises ~20 min before GC)
$vlTimes   = riseSetUT(260.0, -29.0, $lat, $lon, $date);
$vlRise_ut = $vlTimes['rise'];
// VL rise = max(geometric rise, end of astronomical twilight)
if ($vlRise_ut !== null && $astroEnd_ut !== null) {
    $vr_nf  = max($nf($vlRise_ut), $nf($astroEnd_ut));
    $vlRise = utToLocal($vr_nf > 24.0 ? $vr_nf - 24.0 : $vr_nf, $date);
} else {
    $vlRise = ($vlRise_ut !== null) ? utToLocal($vlRise_ut, $date) : '—';
}
$vlSet = $astroBegin;

$weatherData = fetchWeatherData($lat, $lon);
$weatherCurrent = (isset($weatherData['current']) && is_array($weatherData['current'])) ? $weatherData['current'] : [];
$temperature = isset($weatherCurrent['temperature_2m']) ? (int)round((float)$weatherCurrent['temperature_2m']) . '°C' : '—';
$humidity = isset($weatherCurrent['relative_humidity_2m']) ? (int)round((float)$weatherCurrent['relative_humidity_2m']) . '%' : '—';
$windSpeed = isset($weatherCurrent['wind_speed_10m']) ? (int)round((float)$weatherCurrent['wind_speed_10m']) . ' km/h' : '—';
$cloudCover = isset($weatherCurrent['cloud_cover']) ? (int)round((float)$weatherCurrent['cloud_cover']) . '%' : '—';
$weatherLabel = weatherCodeLabel(isset($weatherCurrent['weather_code']) ? (int)$weatherCurrent['weather_code'] : null);
$weatherForecast = buildWeatherForecastByOffset(
  (isset($weatherData['hourly']) && is_array($weatherData['hourly'])) ? $weatherData['hourly'] : [],
  [6, 12, 24, 72]
);
$weatherDetailed = buildWeatherDetailedForecast(
  (isset($weatherData['hourly']) && is_array($weatherData['hourly'])) ? $weatherData['hourly'] : []
);

// Golden hour
$goldenHours = goldenHourTimes($lat, $lon, $date);

// Tidal data via Open-Meteo Marine (free, no API key)
$nearestPortInfo = nearestPortInfo($lat, $lon);
$nearestPortName = $nearestPortInfo['name'];
$showTides = $nearestPortName !== '' && $nearestPortInfo['distanceKm'] <= $tidesDistanceThresholdKm;
$tidalRaw        = $showTides ? fetchTidalDataOpenMeteo($lat, $lon, $date) : [];
$tidalExtremes   = $showTides ? detectTidalExtremes($tidalRaw) : ['high' => [], 'low' => []];
$highTides = [];
$lowTides  = [];
$hwHeights = [];
$lwHeights = [];
foreach ($tidalExtremes['high'] as $e) {
    $highTides[] = $e['time'] . ' (' . number_format($e['height'], 2) . 'm)';
    $hwHeights[] = $e['height'];
}
foreach ($tidalExtremes['low'] as $e) {
    $lowTides[] = $e['time'] . ' (' . number_format($e['height'], 2) . 'm)';
    $lwHeights[] = $e['height'];
}
$highTidesStr  = $highTides !== [] ? implode(' / ', $highTides) : '—';
$lowTidesStr   = $lowTides  !== [] ? implode(' / ', $lowTides)  : '—';
$tidalRange    = ($hwHeights !== [] && $lwHeights !== []) ? max($hwHeights) - min($lwHeights) : null;
$tidalCoeffStr = $tidalRange !== null ? tideCoeffLabel($tidalRange) : '—';

$sunDecl   = sunDeclination($date);
$sunsetAz  = 360 - (int)riseAzimuth($sunDecl, $lat);
$gcRiseAz  = (int)riseAzimuth(-29.007, $lat);
$gcSetAz   = 360 - $gcRiseAz;
$vlRiseAz  = (int)riseAzimuth(-29.0, $lat);
$vlSetAz   = 360 - $vlRiseAz;
?>
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<script>try{if(localStorage.getItem("nightMode")==="1")document.documentElement.classList.add("night-mode");}catch(e){}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MySky @ <?= htmlspecialchars($locationName) ?></title>
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
<style>
.layout{grid-template-columns:360px minmax(0,1fr) 360px!important;align-items:start}
.main{min-width:0}
.right-column{display:flex;flex-direction:column;gap:12px}
.right-column .layers-card{position:static}
.layers-card{display:flex;flex-direction:column;gap:12px;padding:14px 16px}
.layers-card p{margin:0;color:#cedaeb;line-height:1.45}
.layers-legend{display:flex;gap:8px;flex-wrap:wrap}
.layer-pill{background:#18283d;border:1px solid #2b4260;color:#dce7f5;padding:9px 12px;border-radius:999px;font-weight:900;cursor:pointer;font-size:12px;line-height:1}
.layer-pill.active{background:#226fe2;border-color:#4d93ff;box-shadow:0 0 0 1px rgba(77,147,255,.18) inset}
.object-search{display:grid;gap:7px}
.object-search span{font-size:12px;color:#9eb1cc;font-weight:800;text-transform:uppercase;letter-spacing:.04em}
.object-search input{appearance:none;-webkit-appearance:none;background:#081220;color:#eef7ff;border:1px solid #52657e;border-radius:8px;padding:11px 12px;font-weight:700;min-width:0}
.object-results{display:grid;gap:8px;max-height:240px;overflow-y:auto;padding-right:2px}
.object-card{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:rgba(255,255,255,.03);color:#dce7f5;font-size:13px;cursor:pointer}
.object-card.active{border-color:#49ee61;background:rgba(73,238,97,.11)}
.object-card strong{display:block;font-size:14px;color:#f1f7ff}
.object-card .meta{color:#aab7ca;font-size:12px;white-space:nowrap}
.object-detail{padding:12px 12px 13px;border:1px solid var(--line);border-radius:10px;background:rgba(8,17,30,.72);color:#dce7f5;line-height:1.45;font-size:13px}
.object-detail strong{color:#f1f7ff}
.object-label{fill:#f1f7ff;font-weight:900;font-size:13px;paint-order:stroke;stroke:#06101d;stroke-width:4px;stroke-linejoin:round}
.object-label.selected{fill:#49ee61;stroke:#07130c}
.object-point circle,.object-point path,.object-constellation polyline{filter:drop-shadow(0 0 6px currentColor)}
.object-point.selected circle,.object-constellation.selected polyline{stroke-width:4}
.object-constellation line{stroke-linecap:round}
.object-constellation path,.object-constellation polyline{fill:none;stroke-width:2.4;stroke-linejoin:round}
.planet-m{color:var(--orange)}
.constellation-m{color:var(--cyan)}
.deepsky-m{color:#ff9cc8}
.horizon-fill{fill:#000;opacity:1}
.star-field{pointer-events:none}
.mw-image{pointer-events:none}
.star-field .const-line{fill:none;stroke:rgba(120,170,230,.32);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.star-field .star-name{fill:rgba(205,222,245,.78);font-size:11px;font-weight:700;paint-order:stroke;stroke:rgba(2,6,14,.85);stroke-width:3px}
.horizon-profile-360{fill:none;stroke:#040404;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:.995;filter:none}
.horizon-profile-panorama{fill:none;stroke:rgba(170,208,238,.62);stroke-width:2.15;stroke-linecap:round;stroke-linejoin:round;opacity:.98;filter:drop-shadow(0 0 4px rgba(120,184,238,.45))}
.panorama-ground-mask{display:none}
.panorama-ground-cover{position:absolute;left:0;right:0;bottom:0;height:0;background:transparent}
.inclination-frame{aspect-ratio:2/3;  width: 55%; margin: 0 auto;background:radial-gradient(circle at 50% 0%,rgba(45,98,166,.28),rgba(4,12,24,.9) 58%,rgba(2,7,15,.98) 100%),radial-gradient(circle at 12% 18%,rgba(255,255,255,.55) 0 1.1px,transparent 1.7px),radial-gradient(circle at 78% 11%,rgba(255,255,255,.5) 0 1px,transparent 1.6px),radial-gradient(circle at 64% 52%,rgba(255,255,255,.42) 0 1px,transparent 1.6px),radial-gradient(circle at 35% 71%,rgba(255,255,255,.45) 0 1px,transparent 1.6px),radial-gradient(circle at 48% 37%,rgba(255,255,255,.38) 0 .9px,transparent 1.5px),#040b16;border:1px solid #294769;border-radius:10px;overflow:hidden;position:relative;background-size:cover,72px 72px,86px 86px,98px 98px,112px 112px,130px 130px,auto}
#inclinationSvg{width:100%;height:100%;display:block}
.incl-grid{stroke:rgba(220,235,255,.16);stroke-width:1}
.incl-horizon{stroke:#8fbbe7;stroke-width:2.6;filter:drop-shadow(0 0 6px rgba(135,196,255,.7))}
.incl-horizon-glow{fill:rgba(96,156,220,.2)}
.incl-ground{fill:#000;opacity:.97}
.incl-mw{fill:none;stroke:var(--green);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 8px var(--green))}
.incl-gc{stroke:var(--violet);stroke-width:2.4;fill:none;filter:drop-shadow(0 0 6px var(--violet))}
.incl-axis{stroke:rgba(190,215,245,.75);stroke-width:1.1}
.incl-text{fill:#dbe9fd;font-size:12px;font-weight:800}
.incl-text-strong{fill:var(--cyan);font-size:12px;font-weight:900}
.inclination-meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:8px;padding:0 4px;color:#cfe0f6;font-size:12px;font-weight:700}
.controls{display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.controls-row{display:flex;align-items:center;justify-content:flex-end;gap:16px;flex-wrap:wrap;width:100%}
.controls-row.compact-right{justify-content:flex-end}
.auto-speed-row{display:flex;align-items:center;justify-content:flex-end;gap:16px;flex-wrap:nowrap;white-space:nowrap;max-width:100%}
.sat-block{display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:100%}
.sat-layer-controls{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:nowrap;white-space:nowrap;max-width:100%}
.sat-drag-hint{color:#9ec5f4;font-size:12px;font-weight:700;white-space:nowrap}
.sat-zoom-controls{display:flex;gap:6px}
.sat-zoom-btn{background:#18283d;border:1px solid #2b4260;color:#dce7f5;border-radius:8px;padding:8px 11px;font-weight:900;cursor:pointer;line-height:1}
.sat-zoom-btn:disabled{opacity:.45;cursor:not-allowed}
#satellite360{position:absolute;inset:4.8%;border-radius:50%;overflow:hidden;display:none;z-index:0;transform-origin:center center;will-change:transform}
#satellite360.active{display:block}
#satellite360 .leaflet-control-attribution{display:none}
.sky-bg-360.hidden{display:none}
.timeline-labels span.timeline-pin-right{transform:translateX(-100%);text-align:right}
.timeline .hours{position:relative;display:block;height:16px}
.timeline .hours span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
.config-card{padding:14px 16px}
.config-card p{margin:0;color:#cedaeb;line-height:1.45}
.config-open-btn{width:100%;display:block;text-align:center;text-decoration:none;background:#18324f;border:1px solid #2f5c8c;color:#dce7f5;border-radius:10px;padding:12px;font-weight:900;cursor:pointer}
.modal-backdrop{position:fixed;inset:0;background:rgba(1,7,14,.74);display:none;align-items:center;justify-content:center;padding:20px;z-index:9999}
.modal-backdrop.open{display:flex}
.modal-card{width:min(1200px,96vw);max-height:92vh;overflow:auto;background:linear-gradient(160deg,rgba(17,31,49,.98),rgba(8,17,30,.98));border:1px solid var(--line);border-radius:12px;padding:16px}
.modal-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
.modal-head h3{margin:0;color:var(--blue);font-size:18px}
.modal-head-actions{display:flex;align-items:center;justify-content:flex-end;gap:10px}
.modal-head-btn{min-width:108px;height:40px;display:inline-flex;align-items:center;justify-content:center}
.modal-close{background:#18283d;border:1px solid #2b4260;color:#dce7f5;border-radius:8px;cursor:pointer;font-weight:900}
.config-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:12px}
.config-map-block{display:grid;gap:10px}
.config-map{height:360px;border:1px solid #2b4260;border-radius:10px;overflow:hidden}
.config-search-row{display:flex;gap:8px}
.config-search-row input{flex:1;appearance:none;-webkit-appearance:none;background:#081220;color:#eef7ff;border:1px solid #52657e;border-radius:8px;padding:10px 11px;font-weight:700;min-width:0}
.config-search-row button{background:#18324f;border:1px solid #2f5c8c;color:#dce7f5;border-radius:8px;padding:10px 12px;font-weight:900;cursor:pointer}
.config-fields{display:grid;gap:10px}
.config-fields label{display:grid;gap:6px;font-size:13px;color:#cddbed;font-weight:700}
.config-fields input,.config-fields select{appearance:none;-webkit-appearance:none;background:#081220;color:#eef7ff;border:1px solid #52657e;border-radius:8px;padding:10px 11px;font-weight:700;min-width:0}
.config-hint{font-size:12px;color:#9eb1cc;line-height:1.35}
.config-fields-actions{display:flex;gap:10px;flex-wrap:wrap}
.config-secondary-btn{background:#18324f;border:1px solid #2f5c8c;color:#dce7f5;border-radius:8px;padding:10px 12px;font-weight:900;cursor:pointer}
.config-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:12px;flex-wrap:wrap}
.config-status{min-height:20px;font-size:12px;color:#9eb1cc}
.config-vis-section{margin-top:14px;border-top:1px solid var(--line);padding-top:12px}
.config-vis-section h4{margin:0 0 10px;font-size:13px;color:#9eb1cc;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.config-vis-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px 16px}
.config-vis-label{display:flex;align-items:center;gap:8px;font-size:13px;color:#cddbed;font-weight:600;cursor:pointer;user-select:none}
.config-vis-label input[type=checkbox]{width:15px;height:15px;accent-color:#5ba3f5;cursor:pointer;flex-shrink:0}
.weather-forecast{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}
.weather-forecast h3{margin:0 0 10px;color:#9eb1cc;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.04em}
.forecast-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.forecast-item{border:1px solid var(--line);border-radius:10px;padding:10px;background:rgba(255,255,255,.03)}
.forecast-item strong{display:block;margin-bottom:8px;color:#f1f7ff;font-size:13px;font-weight:900;line-height:1.25}
.forecast-row{margin:0;color:#d9e8f8;font-size:12px;line-height:1.35}
.forecast-row + .forecast-row{margin-top:4px}
@media(max-width:900px){.config-grid{grid-template-columns:1fr}.config-map{height:300px}}
@media(max-width:1400px){.layout{grid-template-columns:360px minmax(0,1fr)!important}.right-column{grid-column:1/-1}.right-column .layers-card{position:static}}
@media(max-width:1200px){.selected-panel dl{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:1050px){.layout{grid-template-columns:1fr!important}.bottom-grid{grid-template-columns:1fr}}
@media(max-width:900px){.forecast-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){.selected-panel dl{grid-template-columns:1fr}.forecast-grid{grid-template-columns:1fr}.config-menu{left:0;right:auto;min-width:min(220px,calc(100vw - 20px));width:min(220px,calc(100vw - 20px))}.config-view-tabs{flex-direction:column}.config-view-tab{width:100%}}
.header-icons{display:flex;gap:8px;align-items:center;margin-left:12px}
.header-config-wrap{position:relative}
.header-address-search{display:flex;align-items:center;gap:8px;max-width:320px;width:min(32vw,320px);margin-left:8px}
.header-address-search input{flex:1;appearance:none;-webkit-appearance:none;background:#081220;color:#eef7ff;border:1px solid #52657e;border-radius:8px;padding:9px 10px;font-weight:700;min-width:0}
.header-address-search button{background:#18324f;border:1px solid #2f5c8c;color:#dce7f5;border-radius:8px;padding:9px 10px;font-weight:900;cursor:pointer}
.header-icon-btn{background:transparent;border:none;font-size:20px;cursor:pointer;padding:4px 8px;border-radius:6px;transition:all 0.15s ease}
.header-icon-btn:hover{background:rgba(255,255,255,.1)}
.config-menu{position:absolute;top:calc(100% + 8px);right:0;display:none;grid-template-columns:1fr;gap:8px;min-width:220px;padding:8px;background:rgba(8,17,30,.96);border:1px solid var(--line);border-radius:10px;box-shadow:0 18px 40px rgba(0,0,0,.35);z-index:10}
.config-menu.open{display:grid}
.config-menu button{width:100%;text-align:left;background:#102033;border:1px solid #2b4260;color:#dce7f5;border-radius:8px;padding:10px 12px;font-weight:800;cursor:pointer}
.config-menu button:hover{background:#17314e}
.config-view-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;border-bottom:1px solid var(--line);padding-bottom:8px}
.config-view-tab{appearance:none;-webkit-appearance:none;background:#102033;border:1px solid #2b4260;color:#dce7f5;border-radius:8px;padding:10px 14px;font-weight:900;cursor:pointer}
.config-view-tab.active{background:#18324f;border-color:#2f5c8c;color:#eef7ff;box-shadow:inset 0 0 0 1px rgba(143,200,255,.2)}
.config-view{display:none}
.config-view.active{display:block}
.location-name-dialog{max-width:600px;width:min(600px,100%)}
.location-name-dialog .config-fields{gap:14px}
.location-name-dialog .config-fields-actions{margin-top:4px}
.view-toggle{display:flex;gap:6px;justify-content:center;width:100%}
.view-toggle button{padding:8px 8px;font-size:9px;line-height:1.1;white-space:nowrap;min-width:0}
.page{max-width:2400px;padding:18px 16px 28px}
.view-toggle .layout-toggle{margin-left:14px;background:transparent;border-color:#3d5878;color:#cfe0f5}
.view-toggle .layout-toggle[aria-pressed="true"]{background:#18324f;border-color:#4d93ff;color:#fff}
@media(min-width:761px){
  body.layout-focus .layout{grid-template-columns:minmax(0,1fr)!important}
  body.layout-focus .layout>aside{display:none!important}
  body.layout-focus .sky-stage{max-width:min(1100px,calc(100vh - 120px))}
  body.layout-focus .sky-panel{max-width:calc((100vh - 140px) * 1000 / 445);margin-left:auto;margin-right:auto}
  body.layout-focus .terrain-frame{height:min(860px,calc(100vh - 200px))}
}
@media(max-width:760px){.view-toggle .layout-toggle{display:none}}
.view-toggle .night-toggle{margin-left:6px;background:transparent;border-color:#6b2a2a;color:#ff9b8f}
.view-toggle .night-toggle[aria-pressed="true"]{background:#3a0c0c;border-color:#c0392b;color:#fff}
/* Modo nocturno: todo a escala de grises y despues multiplicado por rojo (sin verdes ni azules). */
html.night-mode body::before,html.night-mode body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:2147483646}
html.night-mode body::before{-webkit-backdrop-filter:grayscale(1) contrast(1.1);backdrop-filter:grayscale(1) contrast(1.1)}
html.night-mode body::after{z-index:2147483647;background:#ff2a14;mix-blend-mode:multiply}
html.night-mode{color-scheme:dark}
.terrain-stage{margin-top:16px;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#071120}
.terrain-toolbar{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line);background:rgba(8,17,30,.82);color:#dce9fb;font-size:13px;font-weight:700}
.terrain-link{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;background:#18324f;border:1px solid #2f5c8c;color:#dce7f5;border-radius:8px;padding:7px 10px;font-size:12px;font-weight:900;white-space:nowrap}
.terrain-frame{display:block;width:100%;height:560px;border:0;background:#040b16}
.meteo-stage{margin-top:16px;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#071120;padding:16px}
.meteo-container{display:flex;flex-direction:column;gap:12px}
.meteo-container h2{margin:0 0 8px;color:#f1f7ff;font-size:16px;font-weight:800}
.meteo-table-wrapper{overflow-x:auto;border-radius:8px;background:rgba(255,255,255,.03);border:1px solid var(--line)}
.meteo-table{width:100%;border-collapse:collapse;font-size:12px}
.meteo-table thead{background:rgba(255,255,255,.06);border-bottom:1px solid var(--line);position:sticky;top:0}
.meteo-table th{padding:10px 8px;text-align:center;color:#cedaeb;font-weight:800;text-transform:uppercase;letter-spacing:.02em;font-size:11px}
.meteo-table td{padding:8px 6px;text-align:center;color:#d9e8f8;border-bottom:1px solid rgba(43,66,96,.3)}
.meteo-table tbody tr:hover{background:rgba(255,255,255,.05)}
.meteo-table .time{text-align:left;font-weight:700;color:#f1f7ff;padding-left:12px}
.meteo-table .cloud-high{color:#6ba3f5}
.meteo-table .cloud-mid{color:#9ab862}
.meteo-table .cloud-low{color:#d89b5b}
.meteo-table .cloud-total{color:#e8b4a5}
.meteo-table .rain-prob{color:#7dd8c4}
.meteo-table .humidity{color:#b8a8d9}
.meteo-table .wind{color:#6ba3f5}
.meteo-table .visibility{color:#a8c9d9}
.time-jump-link{color:#8fc8ff;text-decoration:none;border-bottom:1px dashed rgba(143,200,255,.55);padding-bottom:1px;font-weight:900}
.time-jump-link:hover,.time-jump-link:focus-visible{color:#c8e7ff;border-bottom-color:#c8e7ff;outline:none}
.time-next-day{color:#32d4ff;font-weight:bold}
.planning-card{display:grid;gap:10px}
.planning-help{margin:0;color:#cedaeb;line-height:1.45}
.planning-row{display:grid;gap:6px}
.planning-inline{display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:8px;align-items:end}
.planning-row label{font-size:12px;color:#9eb1cc;font-weight:800;text-transform:uppercase;letter-spacing:.04em}
.planning-row input,.planning-row select{appearance:none;-webkit-appearance:none;background:#081220;color:#eef7ff;border:1px solid #52657e;border-radius:8px;padding:10px 11px;font-weight:700;min-width:0}
.planning-actions{display:flex;gap:8px;flex-wrap:wrap}
.planning-btn{background:#18324f;border:1px solid #2f5c8c;color:#dce7f5;border-radius:8px;padding:10px 12px;font-weight:900;cursor:pointer}
.planning-btn.warn{background:#3b1f24;border-color:#7f3a44;color:#ffdbe0}
.planning-icon-btn{width:44px;height:42px;display:inline-flex;align-items:center;justify-content:center;padding:0;font-size:18px;line-height:1}
.planning-share-url{font-size:12px;color:#9eb1cc;word-break:break-all;min-height:18px}
.planning-status{font-size:12px;color:#9eb1cc;min-height:18px}
.planning-description{font-size:12px;color:#7d93b3;min-height:16px;margin-top:2px}
.panorama-tools-row{display:flex;align-items:stretch;justify-content:space-between;gap:10px;margin-top:10px;margin-bottom:10px}
.panorama-tools-row .focal-control-panorama{margin:0;flex:0 0 auto}
.panorama-info-card{flex:1 1 auto;min-width:0;display:flex;align-items:center;padding:8px 11px;border:1px solid rgba(80,120,170,.7);border-radius:8px;background:rgba(8,17,30,.72);backdrop-filter:blur(4px);color:#dce9fb;font-size:13px;font-weight:700;line-height:1.35}
.panorama-info-card strong{color:var(--cyan)}
@media(max-width:640px){.planning-inline{grid-template-columns:minmax(0,1fr) 40px}.planning-icon-btn{width:40px;height:40px;font-size:17px}}
@media(max-width:900px){.terrain-frame{height:460px}}
@media(max-width:640px){.view-toggle button{padding:7px 5px;font-size:10px}}
@media(max-width:900px){.panorama-tools-row{flex-direction:column;align-items:stretch}.panorama-tools-row .focal-control-panorama{width:100%;justify-content:space-between}.panorama-info-card{font-size:12px}}
.mobile-app-tabs{display:none}
@media(max-width:760px){
  html.mobile-app-tabs-ready body{padding-bottom:calc(78px + env(safe-area-inset-bottom))}
  html.mobile-app-tabs-ready .mobile-app-tabs{position:fixed;z-index:1000;inset:auto 0 0;display:flex;gap:4px;overflow-x:auto;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:7px 8px calc(7px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:rgba(5,13,24,.96);backdrop-filter:blur(12px)}
  html.mobile-app-tabs-ready .mobile-app-tabs::-webkit-scrollbar{display:none}
  .mobile-app-tab{flex:1 0 72px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:54px;padding:5px 4px;background:transparent;border:1px solid transparent;border-radius:9px;color:#9eb1cc;font-size:10px;font-weight:800;line-height:1.1;white-space:nowrap}
  .mobile-app-tab .mobile-app-tab-icon{font-size:17px;line-height:1}
  .mobile-app-tab[aria-current="page"]{color:#eef7ff;background:#18324f;border-color:#2f5c8c}
  .mobile-app-tab:focus-visible{outline:2px solid #8fc8ff;outline-offset:1px}
  html.mobile-app-tabs-ready body[data-mobile-tab] .layout>.main,
  html.mobile-app-tabs-ready body[data-mobile-tab] .layout>aside{display:none!important}
  html.mobile-app-tabs-ready body[data-mobile-tab="summary"] .layout>.main,
  html.mobile-app-tabs-ready body[data-mobile-tab="summary"] .layout>aside:not(.right-column){display:block!important}
  html.mobile-app-tabs-ready body[data-mobile-tab="summary"] .hero-head .controls,
  html.mobile-app-tabs-ready body[data-mobile-tab="summary"] .hero .view-pane{display:none!important}
  html.mobile-app-tabs-ready body[data-mobile-tab="360"] .layout>.main,
  html.mobile-app-tabs-ready body[data-mobile-tab="panorama"] .layout>.main,
  html.mobile-app-tabs-ready body[data-mobile-tab="inclination"] .layout>.main,
  html.mobile-app-tabs-ready body[data-mobile-tab="terrain"] .layout>.main,
  html.mobile-app-tabs-ready body[data-mobile-tab="meteo"] .layout>.main{display:block!important}
  html.mobile-app-tabs-ready body[data-mobile-tab] .hero .view-pane{display:none!important}
  html.mobile-app-tabs-ready body[data-mobile-tab="360"] #view360,
  html.mobile-app-tabs-ready body[data-mobile-tab="panorama"] #viewPanorama,
  html.mobile-app-tabs-ready body[data-mobile-tab="inclination"] #viewInclination,
  html.mobile-app-tabs-ready body[data-mobile-tab="terrain"] #viewTerrain,
  html.mobile-app-tabs-ready body[data-mobile-tab="meteo"] #viewMeteo{display:block!important}
  html.mobile-app-tabs-ready body[data-mobile-tab="favorites"] .layout>.right-column,
  html.mobile-app-tabs-ready body[data-mobile-tab="conditions"] .layout>.right-column{display:flex!important}
  html.mobile-app-tabs-ready body[data-mobile-tab="favorites"] .right-column>.note,
  html.mobile-app-tabs-ready body[data-mobile-tab="conditions"] .right-column>.note{display:none!important}
  html.mobile-app-tabs-ready body[data-mobile-tab="favorites"] .right-column>.favorite-card,
  html.mobile-app-tabs-ready body[data-mobile-tab="favorites"] .right-column>.planning-card,
  html.mobile-app-tabs-ready body[data-mobile-tab="conditions"] .right-column>.conditions-card{display:grid!important}
  html.mobile-app-tabs-ready .hero-head{flex-wrap:wrap}
}
</style>
</head>
<body>
<div class="page">
  <header class="top">
    <div><h1 id="locationTitle"><img src="favicon.svg" width="35" height="35" alt="Icono de la aplicación"> <?= htmlspecialchars($locationName) ?></h1><div id="locationSubtitle" class="subtitle"><?= htmlspecialchars(coordLabel($lat, 'N', 'S')) ?>, <?= htmlspecialchars(coordLabel($lon, 'E', 'O')) ?></div></div>
    <form method="get" class="date-form">
      <label for="date">Fecha:</label>
      <input id="date" class="date-input" type="date" name="date" value="<?= htmlspecialchars($date) ?>" required>
      <input type="hidden" name="lat" value="<?= htmlspecialchars(number_format($lat, 6, '.', '')) ?>">
      <input type="hidden" name="lon" value="<?= htmlspecialchars(number_format($lon, 6, '.', '')) ?>">
      <input type="hidden" name="loc" value="<?= htmlspecialchars($locationName) ?>">
      <button type="button" class="calendar-btn" onclick="openCalendar()" title="Abrir calendario">📅</button>
      <a class="daybtn" href="<?= htmlspecialchars($prevDateUrl) ?>" title="Día anterior">←</a>
      <a class="daybtn" href="<?= htmlspecialchars($nextDateUrl) ?>" title="Día siguiente">→</a>
      <noscript><button type="submit">Actualizar</button></noscript>
      <div class="header-address-search">
        <input id="headerAddressSearch" type="search" placeholder="Buscar dirección" autocomplete="off" aria-label="Buscar dirección">
        <button type="button" id="headerAddressSearchBtn" aria-label="Buscar dirección">Buscar</button>
      </div>
      <div class="header-icons">
        <button type="button" id="headerManualBtn" class="header-icon-btn" title="Manual de usuario">📖</button>
        <div class="header-config-wrap">
          <button type="button" id="headerConfigBtn" class="header-icon-btn" title="Configuración">⚙️</button>
          <div id="configActionMenu" class="config-menu" role="menu" aria-hidden="true">
            <button type="button" id="saveCurrentLocationAction" role="menuitem">Guardar ubicación actual</button>
            <button type="button" id="saveCurrentPlanningAction" role="menuitem">Guardar la planificación actual</button>
            <button type="button" id="openLocationsConfigAction" role="menuitem">Ubicaciones...</button>
            <button type="button" id="openPlanningManagerAction" role="menuitem">Planificaciones...</button>
            <button type="button" id="openVisualizationConfigAction" role="menuitem">Visualización...</button>
          </div>
        </div>
      </div>
    </form>
  </header>

  <nav class="mobile-app-tabs" aria-label="Secciones de la aplicación">
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="summary" aria-current="page"><span class="mobile-app-tab-icon" aria-hidden="true">🕒</span><span>Resumen</span></button>
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="360"><span class="mobile-app-tab-icon" aria-hidden="true">🌌</span><span>360°</span></button>
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="panorama"><span class="mobile-app-tab-icon" aria-hidden="true">🌄</span><span>Panorámica</span></button>
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="inclination"><span class="mobile-app-tab-icon" aria-hidden="true">📐</span><span>Inclinación</span></button>
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="terrain"><span class="mobile-app-tab-icon" aria-hidden="true">🏔️</span><span>Perfil</span></button>
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="favorites"><span class="mobile-app-tab-icon" aria-hidden="true">📍</span><span>Favoritas</span></button>
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="conditions"><span class="mobile-app-tab-icon" aria-hidden="true">🌤️</span><span>Condiciones</span></button>
    <button type="button" class="mobile-app-tab" data-mobile-tab-target="meteo"><span class="mobile-app-tab-icon" aria-hidden="true">⛅</span><span>Meteo</span></button>
  </nav>

  <div class="layout">
    <aside>
      <section class="card">
        <h2>Resumen de tiempos</h2>
        <table class="times">
          <tr class="orange"><td>🌅 Puesta del Sol</td><td><?= renderSliderTimeLink($sunset) ?><?= renderNextDayBadge($sunset) ?></td></tr>
          <tr class="golden"><td>🌇 Hora dorada (tarde)</td><td><?= htmlspecialchars($goldenHours['eveningStart'], ENT_QUOTES, 'UTF-8') ?> – <?= htmlspecialchars($goldenHours['eveningEnd'], ENT_QUOTES, 'UTF-8') ?></td></tr>
          <tr><td>☀️ Salida del Sol</td><td><?= renderSliderTimeLink($sunrise) ?><?= renderNextDayBadge($sunrise) ?></td></tr>
          <tr class="golden"><td>🌄 Hora dorada (mañana)</td><td><?= htmlspecialchars($goldenHours['morningStart'], ENT_QUOTES, 'UTF-8') ?> – <?= htmlspecialchars($goldenHours['morningEnd'], ENT_QUOTES, 'UTF-8') ?></td></tr>
          <?php if ($moonRiseFirst): ?>
          <tr><td>☾ Salida de la Luna</td><td><?= renderSliderTimeLink($moonRise, $moonRiseNextDay) ?><?= renderNextDayBadge($moonRise, $moonRiseNextDay) ?></td></tr>
          <tr><td>☽ Puesta de la Luna</td><td><?= renderSliderTimeLink($moonSet, $moonSetNextDay) ?><?= renderNextDayBadge($moonSet, $moonSetNextDay) ?></td></tr>
          <?php else: ?>
          <tr><td>☽ Puesta de la Luna</td><td><?= renderSliderTimeLink($moonSet, $moonSetNextDay) ?><?= renderNextDayBadge($moonSet, $moonSetNextDay) ?></td></tr>
          <tr><td>☾ Salida de la Luna</td><td><?= renderSliderTimeLink($moonRise, $moonRiseNextDay) ?><?= renderNextDayBadge($moonRise, $moonRiseNextDay) ?></td></tr>
          <?php endif; ?>
          <tr><td>◐ Iluminación lunar</td><td><?= $moonIllumination ?>%</td></tr>
          <tr><td>◐ Fin crepúsculo astronómico</td><td><?= renderSliderTimeLink($astroEnd) ?><?= renderNextDayBadge($astroEnd) ?></td></tr>
          <tr><td>◑ Inicio crepúsculo astronómico</td><td><?= renderSliderTimeLink($astroBegin) ?><?= renderNextDayBadge($astroBegin) ?></td></tr>
          <tr class="green"><td>☼ Salida visible de la Vía Láctea</td><td><?= renderSliderTimeLink($vlRise) ?><?= renderNextDayBadge($vlRise) ?></td></tr>
          <tr class="red"><td>☼ Ocultación de la Vía Láctea</td><td><?= renderSliderTimeLink($vlSet) ?><?= renderNextDayBadge($vlSet) ?></td></tr>
          <tr class="violet"><td>✣ Salida del Centro Galáctico</td><td><?= renderSliderTimeLink($gcRise) ?><?= renderNextDayBadge($gcRise) ?></td></tr>
          <tr class="violet"><td>★ Mejor momento Centro Galáctico</td><td><?= $gcBest ?></td></tr>
          <tr class="violet"><td>○ Puesta del Centro Galáctico</td><td><?= renderSliderTimeLink($gcSet) ?><?= renderNextDayBadge($gcSet) ?></td></tr>
          <?php if ($showTides): ?>
          <tr class="teal"><td>🌊 Pleamar (<?= htmlspecialchars($nearestPortName, ENT_QUOTES, 'UTF-8') ?>)</td><td><?= htmlspecialchars($highTidesStr, ENT_QUOTES, 'UTF-8') ?></td></tr>
          <tr class="teal"><td>🌊 Bajamar (<?= htmlspecialchars($nearestPortName, ENT_QUOTES, 'UTF-8') ?>)</td><td><?= htmlspecialchars($lowTidesStr, ENT_QUOTES, 'UTF-8') ?></td></tr>
          <tr class="teal"><td>📊 Coef. marea (aprox.)</td><td><?= htmlspecialchars($tidalCoeffStr, ENT_QUOTES, 'UTF-8') ?></td></tr>
          <?php endif; ?>
        </table>
      </section>
      <section class="card info-card">
        <h2>Información</h2>
        <p>Horarios calculados/aproximados para <?= htmlspecialchars($locationName) ?> el <?= htmlspecialchars($displayDate) ?>.</p>
        <p>En la tabla, <span class="time-next-day">(+1)</span> indica que la hora corresponde al día siguiente dentro de la sesión nocturna.</p>
        <p>La vista panorámica está orientada mirando hacia el Sur: izquierda = E/SE, centro = S, derecha = SO/O.</p>
        <p>La altura máxima de la Vía Láctea se calcula muestreando el plano galáctico visible; la inclinación es la pendiente aparente del arco en la panorámica Sur.</p>
      </section>
      <!-- <section class="card legend-card">
        <h2>Leyenda</h2>
        <span class="green"><i></i>Salida de la Vía Láctea</span>
        <span class="red"><i></i>Ocultación de la Vía Láctea</span>
        <span class="violet"><i></i>Centro Galáctico</span>
        <span class="orange"><i></i>Sol: salida, puesta y trayectoria</span>
        <span class="cyan"><i></i>Luna: salida y puesta</span>
      </section> -->
    </aside>

    <main class="main">
      <section class="card views-selector-card" style="padding: 12px 16px; margin-bottom: 18px;">
        <div class="view-toggle">
          <button type="button" id="btn360" class="active">Vista 360°</button>
          <button type="button" id="btnPanorama">Panorámica</button>
          <button type="button" id="btnInclination">Inclinación</button>
          <button type="button" id="btnTerrain">Perfil </button>
          <button type="button" id="btnMeteo">Meteo</button>
          <button type="button" id="btnLayoutFocus" class="layout-toggle" aria-pressed="false" title="Ocultar los paneles laterales para ampliar la vista central">Ocultar paneles</button>
          <button type="button" id="btnNightMode" class="night-toggle" aria-pressed="false" title="Modo nocturno: tonos rojos para no deslumbrar">Modo nocturno</button>
        </div>
      </section>

      <section class="card hero">
        <div class="hero-head">

          <div class="controls">
            <div class="controls-row compact-right" style="justify-content: space-between; align-items: center;">
              <div id="satelliteControlsRow" class="controls-row compact-right" style="margin: 0; width: auto;">
                <div class="sat-block" style="align-items: flex-start;">
                  <div class="sat-layer-controls">
                    <label class="switch-label">Horizonte <input id="horizonLayerToggle" type="checkbox" checked><span class="switch"></span></label>
                    <label class="switch-label">Capa satélite <input id="satelliteLayerToggle" type="checkbox"><span class="switch"></span></label>
                    <div class="sat-zoom-controls">
                      <button type="button" id="satZoomOut" class="sat-zoom-btn" aria-label="Alejar mapa satélite">-</button>
                      <button type="button" id="satZoomIn" class="sat-zoom-btn" aria-label="Acercar mapa satélite">+</button>
                    </div>
                  </div>
                  <span class="sat-drag-hint" style="text-align: left;">Ctrl + arrastrar: mover mapa</span>
                </div>
              </div>
              <div class="panorama-help" style="position: static; display: inline-block;">Arrastra para rotar · <strong id="heading360">N · 0°</strong></div>
            </div>
            <div class="controls-row compact-right">
              <div class="auto-speed-row" id="autoSpeedRow">
                <label class="switch-label">Auto: <input id="autoPlay" type="checkbox"><span class="switch"></span></label>
                <div class="speed">
                  <span>Velocidad:</span>
                  <button type="button" data-speed="0.5">0.5x</button>
                  <button type="button" class="active" data-speed="1">1x</button>
                  <button type="button" data-speed="2">2x</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="view360" class="view-pane active">
          <div class="sky-stage" id="sky360Stage">
            <div class="sky-bg-360" id="skyBg360"></div>
            <div id="satellite360" aria-label="Capa satélite para orientación sobre terreno"></div>
            <svg id="skySvg360" viewBox="0 0 640 640" role="img" aria-label="Vista circular 360 grados del cielo" style="cursor:grab">
              <circle class="horizon" cx="320" cy="320" r="238"/>
              <circle class="gridline" cx="320" cy="320" r="158"/>
              <circle class="gridline" cx="320" cy="320" r="78"/>
              <g id="sky360Rotate">
                <line class="axis" x1="320" y1="82" x2="320" y2="558"/>
                <line class="axis" x1="82" y1="320" x2="558" y2="320"/>
                <image id="mwImage360" class="mw-image" x="82" y="82" width="476" height="476" preserveAspectRatio="none" href="" style="display:none" aria-hidden="true"/>
                <g id="starField360" class="star-field" aria-hidden="true"></g>
                <path id="horizonFill360" class="horizon-fill" d=""/>
                <path id="horizonProfile360" class="horizon-profile-360" d=""/>
                <path id="sunPath360" class="sun-path-360" d=""/>
                <path id="moonPath360" class="moon-path-360" d=""/>
                <path id="mwPlane360Path" class="mw-plane-360" d=""/>
                <g id="objectLayer360"></g>
                <g id="sunPosition360" class="mark sun-current" style="--c:#ffb02e"><circle cx="320" cy="320" r="7"/><text x="332" y="316">Sol</text></g>
                <g id="sunriseMarker360" class="mark" style="--c:#ffb02e"><circle cx="320" cy="320" r="7"/><text x="332" y="316">Salida Sol</text></g>
                <g id="sunsetMarker360" class="mark" style="--c:#ffb02e"><circle cx="320" cy="320" r="7"/><text x="332" y="316">Puesta Sol</text></g>
                <g id="moonriseMarker360" class="mark" style="--c:#32d4ff"><circle cx="320" cy="320" r="7"/><text x="332" y="316">Salida Luna</text></g>
                <g id="moonsetMarker360" class="mark" style="--c:#32d4ff"><circle cx="320" cy="320" r="7"/><text x="332" y="316">Puesta Luna</text></g>
                <g id="moonPosition360" class="moon-current" style="--c:#d9d9d9"><circle cx="320" cy="320" r="7"/><text x="332" y="316">Luna</text></g>
                <?= marker360($vlRiseAz, 'Salida VL', $vlRise, '#56f06a', 238, 'vlRiseMarker360') ?>
                <?= marker360($vlRiseAz, 'Salida cola VL', $vlRise, '#56f06a', 238, 'vlRiseTailMarker360') ?>
                <?= marker360($vlSetAz, 'Ocultación VL', $vlSet, '#ff4f45', 238, 'vlSetMarker360') ?>
                <?= marker360($vlSetAz, 'Ocultación cola VL', $vlSet, '#ff4f45', 238, 'vlSetFrontMarker360') ?>
                <?= marker360($gcRiseAz, 'Salida CG', $gcRise, '#b678ff', 238, 'gcRiseMarker360') ?>
                <?= marker360($gcSetAz, 'Puesta CG', $gcSet, '#4bd7ff', 238, 'gcSetMarker360') ?>
              </g>
              <g id="dynamicDirections360"></g>
            </svg>
          </div>
        </div>

        <div id="viewPanorama" class="view-pane">
          <div class="sky-panel" id="skyPanel">
            <div class="sky-photo" id="skyPhoto"></div>
            <div class="sky-stars" id="skyStars" aria-hidden="true"></div>
            <div class="panorama-ground-cover" aria-hidden="true"></div>
            <svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMin slice" class="sky-overlay" aria-label="Panorámica orientable 360 grados">
              <path class="dome" d="M40,430 C150,60 850,60 960,430" />
              <line class="axis" x1="500" y1="80" x2="500" y2="470" />
              <line class="axis" x1="40" y1="430" x2="960" y2="430" />
              <path class="alt" d="M180,430 C250,210 750,210 820,430" />
              <path class="alt" d="M280,430 C330,300 670,300 720,430" />
              <path class="alt" d="M380,430 C410,370 590,370 620,430" />
              <path class="panorama-ground-mask" d="M0 380 L1000 380 L1000 520 L0 520 Z"/>
              <image id="mwImagePanorama" class="mw-image" x="0" y="0" width="1000" height="520" preserveAspectRatio="none" href="" style="display:none" aria-hidden="true"/>
              <g id="starFieldPanorama" class="star-field" aria-hidden="true"></g>
              <path id="horizonFillPanorama" class="horizon-fill" d=""/>
              <path id="horizonProfilePanorama" class="horizon-profile-panorama" d=""/>
              <g id="dynamicDirections"></g>
              <path id="sunPath" class="sun-path" d=""/>
              <path id="moonPath" class="moon-path" d=""/>
              <path id="mwPlanePath" class="mw-plane" d=""/>
              <g id="objectLayerPanorama"></g>
              <circle id="moonDot" class="moon-dot" cx="820" cy="375" r="12"/>
              <g id="sunPositionMarker" class="svg-marker orange-m sun-current"><circle cx="710" cy="430" r="10"/><text x="690" y="398">Sol</text></g>
              <g id="sunriseMarker" class="svg-marker orange-m"><line x1="710" y1="430" x2="710" y2="402"/><circle cx="710" cy="430" r="8"/><text x="675" y="398">Salida del Sol</text></g>
              <g id="sunsetMarker" class="svg-marker orange-m"><line x1="710" y1="430" x2="710" y2="402"/><circle cx="710" cy="430" r="8"/><text x="675" y="398">Puesta del Sol</text></g>
              <g id="moonriseMarker" class="svg-marker cyan-m"><line x1="710" y1="430" x2="710" y2="402"/><circle cx="710" cy="430" r="8"/><text x="675" y="398">Salida Luna</text></g>
              <g id="moonsetMarker" class="svg-marker cyan-m"><line x1="710" y1="430" x2="710" y2="402"/><circle cx="710" cy="430" r="8"/><text x="675" y="398">Puesta Luna</text></g>              <g id="moonPositionMarker" class="svg-marker moon-current"><circle cx="710" cy="430" r="10"/><text x="675" y="398">Luna</text></g>              <g id="mwMarker" class="svg-marker green-m"><line x1="250" y1="430" x2="250" y2="400"/><circle cx="250" cy="430" r="8"/><text x="215" y="390">Vía Láctea<tspan x="215" dy="18">visible</tspan></text></g>
              <g id="gcMarker" class="svg-marker violet-m"><path d="M515 305 l0 28 M501 319 l28 0"/><circle cx="515" cy="319" r="11"/><text x="470" y="285">Centro Galáctico</text></g>
            </svg>
          </div>
          <div class="panorama-tools-row">
            <label class="focal-control focal-control-panorama">
              Focal simulada
              <select class="focal-preset-select" data-focal-select>
                <option value="na"<?= $focalPreset === 'na' ? ' selected' : '' ?>>n/a</option>
                <option value="16mm"<?= $focalPreset === '16mm' ? ' selected' : '' ?>>16mm</option>
                <option value="35mm"<?= $focalPreset === '35mm' ? ' selected' : '' ?>>35mm</option>
                <option value="50mm"<?= $focalPreset === '50mm' ? ' selected' : '' ?>>50mm</option>
                <option value="200mm"<?= $focalPreset === '200mm' ? ' selected' : '' ?>>200mm</option>
              </select>
            </label>
            <div class="panorama-info-card">Arrastrar cambia orientación · Ctrl + arrastrar vertical ajusta pitch · <strong id="panoramaHeading">180° (S)</strong> · <strong id="panoramaPitchLabel">Pitch +0.0°</strong></div>
          </div>
          <aside class="selected-panel">
        </div>

        <div id="viewInclination" class="view-pane">
          <div class="inclination-stage">
            <div class="inclination-frame">
              <svg id="inclinationSvg" viewBox="0 0 320 480" role="img" aria-label="Previsualización vertical de la inclinación de la Vía Láctea con cámara apuntando al centro galáctico">
                <line class="incl-grid" x1="160" y1="24" x2="160" y2="456"/>
                <line class="incl-grid" x1="16" y1="240" x2="304" y2="240"/>
                <path id="inclGround" class="incl-ground" d="M0 420 L320 420 L320 480 L0 480 Z"/>
                <path id="inclHorizonGlow" class="incl-horizon-glow" d=""/>
                <path id="inclHorizon" class="incl-horizon" d="M0 420 L320 420"/>
                <path id="inclMwPath" class="incl-mw" d=""/>
                <g id="inclGcMarker" class="incl-gc">
                  <line x1="160" y1="224" x2="160" y2="256"/>
                  <line x1="144" y1="240" x2="176" y2="240"/>
                  <circle cx="160" cy="240" r="10"/>
                  <text x="176" y="244" text-anchor="start" dominant-baseline="middle" style="fill:var(--violet);font-size:12px;font-weight:900;stroke:#06101d;stroke-width:3px;paint-order:stroke;stroke-linejoin:round">CG</text>
                </g>
                <line class="incl-axis" x1="16" y1="462" x2="304" y2="462"/>
                <line class="incl-axis" x1="160" y1="456" x2="160" y2="468"/>
                <text id="inclTiltLabel" class="incl-text-strong" x="16" y="24">Inclinación: 0°</text>
              </svg>
            </div>
            <label class="focal-control focal-control-inclination">
              Focal simulada
              <select class="focal-preset-select" data-focal-select>
                <option value="na"<?= $focalPreset === 'na' ? ' selected' : '' ?>>n/a </option>
                <option value="16mm"<?= $focalPreset === '16mm' ? ' selected' : '' ?>>16mm</option>
                <option value="35mm"<?= $focalPreset === '35mm' ? ' selected' : '' ?>>35mm</option>
                <option value="50mm"<?= $focalPreset === '50mm' ? ' selected' : '' ?>>50mm</option>
                <option value="200mm"<?= $focalPreset === '200mm' ? ' selected' : '' ?>>200mm</option>
              </select>
            </label>
            <div class="inclination-meta">
              <span id="inclAimLabel">Apuntar cámara: Az 180°</span>
              <span id="inclHorizonLabel">Horizonte en Y=420</span>
            </div>
          </div>
        </div>

        <div id="viewTerrain" class="view-pane">
          <div class="terrain-stage">
            <div class="terrain-toolbar">
              <span>Perfil del terreno (Peakfinder)</span>
              <a id="terrainOpenExternal" class="terrain-link" href="https://www.peakfinder.com/es/" target="_blank" rel="noopener noreferrer">Abrir en Peakfinder</a>
            </div>
            <iframe id="terrainIframe" class="terrain-frame" title="Perfil del terreno en Peakfinder" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="about:blank"></iframe>
          </div>
        </div>

        <div id="viewMeteo" class="view-pane">
          <div class="meteo-stage">
            <?php if ($weatherDetailed !== []): ?>
              <div class="meteo-container">
                <h2>Pronóstico meteorológico - Próximas 14 horas</h2>
                <div class="meteo-table-wrapper">
                  <table class="meteo-table">
                    <thead>
                      <tr>
                        <th>Hora local</th>
                        <th>Nubes altas</th>
                        <th>Nubes medias</th>
                        <th>Nubes bajas</th>
                        <th>Nubes totales</th>
                        <th>Prob. lluvia</th>
                        <th>Humedad</th>
                        <th>Viento</th>
                        <th>Visibilidad</th>
                      </tr>
                    </thead>
                    <tbody>
                      <?php foreach ($weatherDetailed as $item): ?>
                        <tr>
                          <td class="time"><?= htmlspecialchars($item['time']) ?></td>
                          <td class="cloud-high"><?= htmlspecialchars((string)$item['cloudHigh']) ?>%</td>
                          <td class="cloud-mid"><?= htmlspecialchars((string)$item['cloudMid']) ?>%</td>
                          <td class="cloud-low"><?= htmlspecialchars((string)$item['cloudLow']) ?>%</td>
                          <td class="cloud-total"><?= htmlspecialchars((string)$item['cloudTotal']) ?>%</td>
                          <td class="rain-prob"><?= htmlspecialchars((string)$item['rainProb']) ?>%</td>
                          <td class="humidity"><?= htmlspecialchars((string)$item['humidity']) ?>%</td>
                          <td class="wind"><?= htmlspecialchars((string)$item['windSpeed']) ?> km/h</td>
                          <td class="visibility"><?= htmlspecialchars((string)$item['visibility']) ?> km</td>
                        </tr>
                      <?php endforeach; ?>
                    </tbody>
                  </table>
                </div>
              </div>
            <?php else: ?>
              <div class="meteo-container">
                <p>No hay datos meteorológicos disponibles.</p>
              </div>
            <?php endif; ?>
          </div>
        </div>



        <div class="timeline">
          
          <div class="timeline-labels">
            <span class="orange" style="left:3%" data-time="<?= htmlspecialchars($sunset, ENT_QUOTES, 'UTF-8') ?>">Ocaso<br><?= $sunset ?></span>
            <span style="left:15%" data-time="<?= htmlspecialchars($astroEnd, ENT_QUOTES, 'UTF-8') ?>">Noche<br><?= $astroEnd ?></span>
            <span class="green" style="left:28%" data-time="<?= htmlspecialchars($vlRise, ENT_QUOTES, 'UTF-8') ?>">Salida VL<br><?= $vlRise ?></span>
            <span class="violet" style="left:40%" data-time="<?= htmlspecialchars($gcRise, ENT_QUOTES, 'UTF-8') ?>">CG<br><?= $gcRise ?></span>
            <span class="violet" style="left:54%" data-time="<?= htmlspecialchars($gcBest, ENT_QUOTES, 'UTF-8') ?>">Best<br><?= $gcBest ?></span>
            <span class="red" style="left:70%" data-time="<?= htmlspecialchars($vlSet, ENT_QUOTES, 'UTF-8') ?>">Ocultación VL<br><?= $vlSet ?></span>
            <span class="violet" style="left:84%" data-time="<?= htmlspecialchars($gcSet, ENT_QUOTES, 'UTF-8') ?>">Puesta CG<br><?= $gcSet ?></span>
            <span class="orange" style="left:96%;transform:translateX(-100%);text-align:right" data-time="<?= htmlspecialchars($sunrise, ENT_QUOTES, 'UTF-8') ?>" data-shift="-4">Amanecer<br><?= $sunrise ?></span>
          </div>
          <div class="bar">
            <div class="seg sunset"></div><div class="seg night"></div><div class="seg mw"></div><div class="seg gc"></div><div class="seg best"></div><div class="seg redseg"></div><div id="dawnSeg" class="seg dawn"></div>
            <input id="hourSlider" type="range" min="1020" max="2040" value="<?= $sliderValue ?>" step="5">
            <div id="thumbLabel">03:30</div>
          </div>
          <div class="hours">
            <span data-time="17:00">17:00</span>
            <span data-time="20:00">20:00</span>
            <span data-time="23:00">23:00</span>
            <span data-time="02:00">02:00</span>
            <span data-time="05:00">05:00</span>
            <span data-time="08:00">08:00</span>
            <span data-time="10:00">10:00</span>
          </div>
        </div>
      </section>

      <section class="card day-slider-section">
        <div class="day-slider-label-left">Hoy: <strong><?= $dayThumbDate ?></strong></div>
        <div class="day-slider-wrap">
          <div class="day-slider-container">
            <input id="daySlider" type="range" min="0" max="<?= $dayRangeMax ?>" value="<?= $dayOffset ?>" step="1" class="day-slider">
            <div id="dayThumbLabel" class="day-thumb-label"></div>
          </div>
          <div class="day-label-right">+2 meses</div>
        </div>
      </section>

              <aside class="selected-panel">
          <dl>
            <dt>Altura Centro Galáctico</dt>
            <dt>Azimut Centro Galáctico</dt>
            <dt>Altura máxima Vía Láctea</dt>
            <dt>Inclinación Vía Láctea</dt>
            <dd data-stat="gcAlt">42.7°</dd>
            <dd data-stat="gcAz">187° (S)</dd>
            <dd data-stat="mwMaxAlt">—</dd>
            <dd data-stat="mwInclination">—</dd>
          </dl>
        </aside>

    </main>
    <aside class="right-column">
      <section class="card note favorite-card">
        <h2>Ubicaciones favoritas</h2>
        <select id="favoriteLocationSelect">
          <option value="">Seleccionar ubicación</option>
        </select>
      </section>
      <section class="card note planning-card">
        <h2>Planificaciones</h2>
        <select id="planningSelect">
          <option value="">Seleccionar planificación...</option>
        </select>
        <div id="planningSelectDescription" class="planning-description"></div>
        <div id="planningStatus" class="planning-status"></div>
      </section>
      <section class="card note conditions-card">
        <h2>Condiciones actuales (<?= htmlspecialchars($locationName) ?>)</h2>
        <div class="weather weather-current">
          <span>🌡️ <?= htmlspecialchars($temperature) ?></span>
          <span>💧 <?= htmlspecialchars($humidity) ?></span>
          <span>💨 <?= htmlspecialchars($windSpeed) ?></span>
          <span>🌤️ <?= htmlspecialchars($weatherLabel) ?></span>
          <span>☁️ <?= htmlspecialchars($cloudCover) ?></span>
        </div>
        <?php if ($weatherForecast !== []): ?>
          <div class="weather-forecast">
            <h3>Previsión próximas horas</h3>
            <div class="forecast-grid">
              <?php foreach ($weatherForecast as $forecast): ?>
                <article class="forecast-item">
                  <strong><?= htmlspecialchars($forecast['offsetLabel']) ?> <?= htmlspecialchars($forecast['timeLabel']) ?></strong>
                  <p class="forecast-row">🌡️ <?= htmlspecialchars($forecast['temperature']) ?>, 💧 <?= htmlspecialchars($forecast['humidity']) ?>, 💨 <?= htmlspecialchars($forecast['windSpeed']) ?></p>
                  <p class="forecast-row">🌤️ <?= htmlspecialchars($forecast['weatherLabel']) ?>, ☁️ <?= htmlspecialchars($forecast['cloudCover']) ?></p>
                </article>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endif; ?>
      </section>
      <section class="card note layers-card">
        <h2>Capas de objetos celestes</h2>
        <p>Activa planetas, constelaciones y deep-sky, y busca objetos concretos para resaltarlos en el mapa.</p>
        <div class="layers-legend">
          <button type="button" class="layer-pill active" data-layer="starField">Cielo real</button>
          <button type="button" class="layer-pill" data-layer="planets">Planetas</button>
          <button type="button" class="layer-pill" data-layer="constellations">Constelaciones</button>
          <button type="button" class="layer-pill" data-layer="deepSky">Deep-sky</button>
        </div>
        <label class="object-search">
          <span>Buscar objeto</span>
          <input id="objectSearch" type="search" placeholder="M31, Venus, Orión..." autocomplete="off">
        </label>
        <div id="objectResults" class="object-results"></div>
        <div id="objectDetail" class="object-detail">Selecciona un objeto para centrarlo y ver sus datos.</div>
      </section>
    </aside>
  </div>
</div>

<div id="configModal" class="modal-backdrop" aria-hidden="true">
  <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="configModalTitle">
    <div class="modal-head">
      <h3 id="configModalTitle">Ubicaciones</h3>
      <div class="modal-head-actions">
        <button type="button" id="saveConfigBtn" class="modal-head-btn">Aceptar</button>
        <button type="button" id="closeConfigModal" class="modal-close modal-head-btn">Cerrar</button>
      </div>
    </div>
    <div class="config-view-tabs" aria-label="Secciones de configuración">
      <button type="button" data-config-view="locations" class="config-view-tab active">Ubicaciones</button>
      <button type="button" data-config-view="visualization" class="config-view-tab">Visualización</button>
    </div>
    <div id="configLocationsView" class="config-view active">
      <div class="config-grid">
        <div class="config-map-block">
          <div id="configMap" class="config-map" aria-label="Mapa para seleccionar coordenadas"></div>
          <div class="config-search-row">
            <input id="configAddressSearch" type="text" placeholder="Buscar dirección (ej. Torre de Hércules, A Coruña)">
            <button type="button" id="configAddressSearchBtn">Buscar</button>
          </div>
        </div>
        <div class="config-fields">
          <label>
            Localizaciones favoritas
            <select id="configFavoritesSelect">
              <option value="">Selecciona una favorita...</option>
              <?php foreach ($favorites as $favorite): ?>
                        <option value='<?= htmlspecialchars(json_encode($favorite, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), ENT_QUOTES, 'UTF-8') ?>'><?= htmlspecialchars($favorite['locationName']) ?> · <?= htmlspecialchars((string)$favorite['lat']) ?> </option>
              <?php endforeach; ?>
            </select>
            <div class="config-hint">Las favoritas pueden guardar también su perfil de horizonte.</div>
          </label>
          <label>
            Nombre de la ubicación
            <input id="configLocationName" type="text" maxlength="80" value="<?= htmlspecialchars($locationName) ?>">
          </label>
          <label>
            Latitud
            <input id="configLat" type="number" min="-90" max="90" step="0.000001" value="<?= htmlspecialchars((string)$lat) ?>">
          </label>
          <label>
            Longitud
            <input id="configLon" type="number" min="-180" max="180" step="0.000001" value="<?= htmlspecialchars((string)$lon) ?>">
          </label>
          <label>
            Horizonte (SILUETA.svg http://peakfinder.com)
            <input id="configSvgFile" type="file" accept=".svg,image/svg+xml">
            <div id="configCurrentHorizonHint" class="config-hint">Horizonte actual: <?= htmlspecialchars((string)$horizonSvg) ?></div>
          </label>
          <label>
            Offset
            <input id="configHorizonOffset" type="number" min="-40" max="40" step="0.1" value="<?= htmlspecialchars((string)round($horizonOffset, 2)) ?>">
            <div class="config-hint">Desplazamiento radial del perfil 360 para alinear terreno y horizonte.</div>
          </label>
          <div class="config-status" id="configStatus">Haz clic en el mapa para elegir coordenadas.</div>
          <div class="config-fields-actions">
            <button type="button" id="saveFavoriteBtn" class="config-secondary-btn">Guardar favorito</button>
            <button type="button" id="deleteFavoriteBtn" class="config-secondary-btn">Eliminar favorito</button>
          </div>
        </div>
      </div>
    </div>
    <div id="configVisualizationView" class="config-view">
      <div class="config-vis-section">
        <h4>Visibilidad en gráficas</h4>
        <div class="config-vis-grid">
          <label class="config-vis-label"><input type="checkbox" id="visGcMarkers" checked> Marcadores CG (salida/ocultación)</label>
          <label class="config-vis-label"><input type="checkbox" id="visSunMarkers" checked> Marcadores Sol (salida/puesta)</label>
          <label class="config-vis-label"><input type="checkbox" id="visSunPath" checked> Arco recorrido Sol</label>
          <label class="config-vis-label"><input type="checkbox" id="visMoonMarkers" checked> Marcadores Luna (salida/puesta)</label>
          <label class="config-vis-label"><input type="checkbox" id="visMoonPath" checked> Arco recorrido Luna</label>
          <label class="config-vis-label"><input type="checkbox" id="visVlMarkers" checked> Marcadores VL (salida/ocultación)</label>
          <label class="config-vis-label"><input type="checkbox" id="visMwPath" checked> Arco recorrido Vía Láctea</label>
          <label class="config-vis-label"><input type="checkbox" id="visMwImage" checked> Imagen de la Vía Láctea (cielo real)</label>
          <label class="config-vis-label"><input type="checkbox" id="visAutoSpeed" checked> Controles de animación (Auto / Velocidad)</label>
        </div>
      </div>
    </div>
  </div>
</div>

<div id="saveLocationNameModal" class="modal-backdrop" aria-hidden="true">
  <div class="modal-card location-name-dialog" role="dialog" aria-modal="true" aria-labelledby="saveLocationNameTitle">
    <div class="modal-head">
      <h3 id="saveLocationNameTitle">Guardar ubicación actual</h3>
      <div class="modal-head-actions">
        <button type="button" id="cancelSaveLocationNameBtn" class="modal-close modal-head-btn">Cerrar</button>
      </div>
    </div>
    <div class="config-fields">
      <label>
        Nombre de la ubicación
        <input id="saveCurrentLocationNameInput" type="text" maxlength="80" value="<?= htmlspecialchars($locationName) ?>">
      </label>
      <div class="config-fields-actions">
        <button type="button" id="confirmSaveLocationNameBtn" class="config-secondary-btn">Guardar</button>
        <button type="button" id="cancelSaveLocationNameAction" class="config-secondary-btn">Cancelar</button>
      </div>
    </div>
  </div>
</div>

<div id="planningManagerModal" class="modal-backdrop" aria-hidden="true">
  <div class="modal-card location-name-dialog" role="dialog" aria-modal="true" aria-labelledby="planningManagerTitle">
    <div class="modal-head">
      <h3 id="planningManagerTitle">Planificaciones</h3>
      <div class="modal-head-actions">
        <button type="button" id="closePlanningManagerModal" class="modal-close modal-head-btn">Cerrar</button>
      </div>
    </div>
    <div class="config-fields">
      <label>
        Selecciona una planificación
        <select id="planningManagerSelect">
          <option value="">Selecciona una planificación...</option>
        </select>
        <div id="planningManagerSelectDescription" class="planning-description"></div>
      </label>
      <div class="config-fields-actions">
        <button type="button" id="renamePlanningBtn" class="config-secondary-btn">Renombrar</button>
        <button type="button" id="deletePlanningManagerBtn" class="config-secondary-btn">Borrar</button>
        <button type="button" id="sharePlanningManagerBtn" class="config-secondary-btn">Compartir</button>
      </div>
    </div>
  </div>
</div>

<div id="planningRenameModal" class="modal-backdrop" aria-hidden="true">
  <div class="modal-card location-name-dialog" role="dialog" aria-modal="true" aria-labelledby="planningRenameTitle">
    <div class="modal-head">
      <h3 id="planningRenameTitle">Renombrar planificación</h3>
      <div class="modal-head-actions">
        <button type="button" id="cancelPlanningRenameBtn" class="modal-close modal-head-btn">Cerrar</button>
      </div>
    </div>
    <div class="config-fields">
      <label>
        Nuevo nombre
        <input id="planningRenameInput" type="text" maxlength="80" value="">
      </label>
      <div class="config-fields-actions">
        <button type="button" id="confirmPlanningRenameBtn" class="config-secondary-btn">Guardar</button>
        <button type="button" id="cancelPlanningRenameAction" class="config-secondary-btn">Cancelar</button>
      </div>
    </div>
  </div>
</div>

<script>
window.ASTRO_DATA = {
  date: <?= js($date) ?>,
  locationName: <?= js($locationName) ?>,
  lat: <?= js($lat) ?>,
  lon: <?= js($lon) ?>,
  horizonSvg: <?= js($horizonSvg) ?>,
  horizonOffset: <?= js(round($horizonOffset, 2)) ?>,
  focalPreset: <?= js($focalPreset) ?>,
  visualizationSettings: <?= js($visualizationSettings) ?>,
  favoriteLocations: <?= js($favorites) ?>,
  dayBaseDate: <?= js($todayDateObj->format('Y-m-d')) ?>,
  moonIllumination: <?= js($moonIllumination) ?>,
  milkyWayTextureVersion: <?= js(is_file(__DIR__.'/milkyway.jpg') ? filemtime(__DIR__.'/milkyway.jpg') : 0) ?>,
  sunrise: <?= js($sunrise) ?>,
  sunset: <?= js($sunset) ?>,
  vlRise: <?= js($vlRise) ?>,
  vlSet: <?= js($vlSet) ?>,
  gcRise: <?= js($gcRise) ?>,
  gcSet: <?= js($gcSet) ?>,
  moonRise: <?= js($moonRise) ?>,
  moonSet: <?= js($moonSet) ?>,
  sunsetAz: <?= js($sunsetAz) ?>,
  vlRiseAz: <?= js($vlRiseAz) ?>,
  vlSetAz: <?= js($vlSetAz) ?>,
  gcRiseAz: <?= js($gcRiseAz) ?>,
  gcSetAz: <?= js($gcSetAz) ?>,
  bodyPositions: <?= js($bodyPositions) ?>
};
</script>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script src="stars.js?v=<?= filemtime(__DIR__.'/stars.js') ?>"></script>
<script src="milkyway.js?v=<?= filemtime(__DIR__.'/milkyway.js') ?>"></script>
<script src="app.js?v=<?= filemtime(__DIR__.'/app.js') ?>"></script>
<footer style="text-align:center;padding:20px;color:#999;font-size:14px;border-top:1px solid #333;margin-top:40px;">
  © 2026 Marcos Gestal. Todos los derechos reservados.
  <div style="margin-top:6px;font-size:12px;color:#7f8ea3">Imagen de la Vía Láctea: <a href="https://sci.esa.int/web/gaia/-/the-colour-of-the-sky-from-gaia-s-early-data-release-3-equirectangular-projection" target="_blank" rel="noopener" style="color:#9fb3cc">ESA/Gaia/DPAC</a> (agradecimiento: A. Moitinho), licencia <a href="https://creativecommons.org/licenses/by-sa/3.0/igo/" target="_blank" rel="noopener" style="color:#9fb3cc">CC BY-SA 3.0 IGO</a>; recortada, volteada y sin fondo difuso.</div>
</footer>
</body>
</html>
