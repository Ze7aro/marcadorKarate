import process from 'node:process';

if (process.platform !== 'linux') {
  console.error(
    'El build Linux debe ejecutarse dentro de Linux (por ejemplo, WSL2, una maquina Linux o CI).',
  );
  console.error(`Sistema actual: ${process.platform}`);
  process.exit(1);
}
