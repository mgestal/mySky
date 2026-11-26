"""Fixtures compartidos para los tests.

Aislamiento: el proyecto no usa base de datos; su estado es `config.json` y `uploads/`.
Los tests NUNCA trabajan sobre la raiz del repo: `make_sandbox()` copia los ficheros
necesarios a un directorio temporal (con `config.json` creado desde `config.json.sample`)
y `PhpServer` sirve ese directorio con `php -S`, de modo que `__DIR__` en PHP apunta
al sandbox.
"""
import os
import shutil
import socket
import subprocess
import tempfile
import time
import unittest
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent


def make_sandbox(test_case: unittest.TestCase, files=("save_config.php",)) -> Path:
    """Crea un directorio temporal con copia de `files` y un config.json de muestra.

    Se elimina automaticamente al terminar el test (addCleanup).
    """
    tmp = Path(tempfile.mkdtemp(prefix="mysky-test-"))
    test_case.addCleanup(shutil.rmtree, tmp, ignore_errors=True)
    for name in files:
        src = REPO_ROOT / name
        dst = tmp / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
    shutil.copy2(REPO_ROOT / "config.json.sample", tmp / "config.json")
    (tmp / "uploads").mkdir()
    return tmp


def _free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


class PhpServer:
    """`php -S` sobre un docroot (sandbox). Uso: `with PhpServer(root) as srv: srv.get(...)`."""

    def __init__(self, docroot: Path):
        self.docroot = Path(docroot)
        self.port = _free_port()
        self.base_url = f"http://127.0.0.1:{self.port}"
        self._proc = None

    def __enter__(self):
        self._proc = subprocess.Popen(
            ["php", "-S", f"127.0.0.1:{self.port}", "-t", str(self.docroot)],
            cwd=self.docroot,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        deadline = time.monotonic() + 5
        while time.monotonic() < deadline:
            try:
                with socket.create_connection(("127.0.0.1", self.port), timeout=0.2):
                    return self
            except OSError:
                time.sleep(0.05)
        self.__exit__(None, None, None)
        raise RuntimeError("php -S no arranco en 5 s")

    def __exit__(self, *exc):
        if self._proc:
            self._proc.terminate()
            self._proc.wait(timeout=5)

    def request(self, path: str, data: dict | None = None):
        """GET (data=None) o POST form-urlencoded. Devuelve (status, body_str)."""
        body = urllib.parse.urlencode(data).encode() if data is not None else None
        req = urllib.request.Request(self.base_url + "/" + path.lstrip("/"), data=body)
        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                return resp.status, resp.read().decode()
        except urllib.error.HTTPError as err:
            return err.code, err.read().decode()


def run_php(code: str, cwd: Path | None = None) -> subprocess.CompletedProcess:
    """Ejecuta un fragmento PHP CLI (`php -r`). Util para tests unitarios de funciones PHP."""
    return subprocess.run(["php", "-r", code], cwd=cwd or REPO_ROOT,
                          capture_output=True, text=True, timeout=30, env=os.environ.copy())
