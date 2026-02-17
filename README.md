# test-node

Перед запуском можно либо:

- Установить зависимости `bash bun install`, создать базу данных в докере `bash docker compose up --build` и отмигрироваться с помощью prisma `bash bunx prisma migrate dev --name init` - после этого можно запустить `bash bun run dev`

## важно: bun\bunx совместим с npm\npx и для запуска не обязательно устанавливать bun!

Чтобы установить зависимости:

```bash
bun install
```

Запуск сервера в dev режиме:

```bash
bun run dev
```

## Второй вариант - использовать скрипт под вашу платформу, написанный для удобства, который сделает всё за вас

### Windows (PowerShell)

```powershell
./windows.cmd
```

If you want to run `.ps1` directly in current shell:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\windows.ps1
```

### macOS

```bash
chmod +x ./macos.sh
./macos.sh
```

Both scripts do:

1. Start Docker Compose database service
2. Run Prisma sync (`prisma generate`, then `prisma migrate deploy`, fallback to `prisma db push`)
3. Start server (`bun run dev`)
