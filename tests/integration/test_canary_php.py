"""Test canario de integracion: levanta PHP sobre un sandbox y verifica el aislamiento.

No prueba logica de negocio: solo que el cliente HTTP, el servidor PHP y el sandbox
funcionan, y que el config.json real del repo no se toca.
"""
import hashlib
import json
import unittest

from tests.support import REPO_ROOT, PhpServer, make_sandbox


def _digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest() if path.exists() else None


class PhpSandboxCanaryTest(unittest.TestCase):
    def test_servidor_php_responde_en_sandbox(self):
        sandbox = make_sandbox(self)
        self.assertNotEqual(sandbox.resolve(), REPO_ROOT)
        with PhpServer(sandbox) as srv:
            status, body = srv.request("save_config.php")  # GET -> 405
        self.assertEqual(status, 405)
        self.assertFalse(json.loads(body)["ok"])

    def test_config_real_no_se_modifica(self):
        real_config = REPO_ROOT / "config.json"
        before = _digest(real_config)
        sandbox = make_sandbox(self)
        with PhpServer(sandbox) as srv:
            status, _ = srv.request("save_config.php", {
                "action": "save_config", "lat": "10", "lon": "20", "locationName": "Sandbox",
            })
        self.assertEqual(status, 200)
        self.assertEqual(_digest(real_config), before)
        self.assertEqual(json.loads((sandbox / "config.json").read_text())["locationName"], "Sandbox")


if __name__ == "__main__":
    unittest.main()
