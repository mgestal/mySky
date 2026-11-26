"""Test canario: comprueba que el runner, las aserciones, el mocking y las dependencias funcionan."""
import unittest
from unittest import mock

from tests.support import REPO_ROOT, run_php


class CanaryTest(unittest.TestCase):
    def test_runner_y_aserciones(self):
        self.assertEqual(1 + 1, 2)

    def test_mocking_disponible(self):
        fake = mock.Mock(return_value=42)
        self.assertEqual(fake(), 42)
        fake.assert_called_once()

    def test_dependencias_del_venv(self):
        import ephem  # requerido por ephemeris.py
        self.assertTrue(hasattr(ephem, "Moon"))

    def test_php_cli_disponible(self):
        result = run_php('echo json_encode(["ok" => true]);')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout, '{"ok":true}')

    def test_repo_root_correcto(self):
        self.assertTrue((REPO_ROOT / "index.php").is_file())


if __name__ == "__main__":
    unittest.main()
