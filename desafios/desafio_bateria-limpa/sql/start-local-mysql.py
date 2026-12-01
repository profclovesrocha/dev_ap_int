import os
import socket
import subprocess
import time
from pathlib import Path


HOST = '127.0.0.1'
PORT = 3308


def port_is_open():
    try:
        with socket.create_connection((HOST, PORT), timeout=0.5):
            return True
    except OSError:
        return False


def main():
    project = Path(__file__).resolve().parents[1]
    data = project / 'instance' / 'mysql'
    if not (data / 'mysql').is_dir():
        raise SystemExit('O diretório de dados da instância local precisa ser inicializado.')
    if port_is_open():
        raise SystemExit(f'A porta {PORT} já está em uso. Confira a conexão BateriaLimpa Local.')

    server = Path(os.environ['ProgramFiles']) / 'MySQL' / 'MySQL Server 8.0' / 'bin' / 'mysqld.exe'
    error_log = data / 'bateria-limpa.err'
    process = subprocess.Popen(
        [
            str(server), '--no-defaults', f'--datadir={data}',
            f'--bind-address={HOST}', f'--port={PORT}', '--mysqlx=OFF',
            f'--log-error={error_log}',
        ],
        creationflags=subprocess.DETACHED_PROCESS | subprocess.CREATE_NEW_PROCESS_GROUP,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    deadline = time.monotonic() + 20
    while time.monotonic() < deadline and process.poll() is None:
        if port_is_open():
            print(f'MySQL disponível em {HOST}:{PORT}.')
            return
        time.sleep(0.3)
    raise SystemExit(f'O MySQL ainda não aceitou conexão. Consulte {error_log}.')


if __name__ == '__main__':
    main()
