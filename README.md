# Portfolio

My personal portfolio, hosted on my VPS: **[kohsey.ovh](https://kohsey.ovh)**

## Self-hosted services

The services in `docker-compose.yml` are exposed through the VPS reverse proxy, each on its own subdomain. Except for the portfolio, they are bound to `127.0.0.1`.

| Service | Subdomain | Local port |
|---|---|---|
| Portfolio | `kohsey.ovh` | `3000` |
| IT-Tools | `it-tools.kohsey.ovh` | `8085` |
| Excalidraw | `excalidraw.kohsey.ovh` | `8086` |
| PrivateBin | `privatebin.kohsey.ovh` | `8087` |
| Homepage | `homepage.kohsey.ovh` | `8088` |
| Planka | `planka.kohsey.ovh` | `1337` |
| Beszel | localhost only | `8090` |

## Adding a new self-hosted tool

1. **Service:** add the service to `docker-compose.yml`, bound to a free local port (`"127.0.0.1:<port>:<container_port>"`). Put its secrets in the VPS `.env` file, never in the repo.
2. **Tools page:** add a card in `src/pages/Tools.tsx`, if the tool should be listed.
3. **DNS:** create the `<name>.kohsey.ovh` record, pointing to the VPS.
4. **Deploy:** merge into `main`. The `Deploy to VPS` workflow pulls the repo and runs `docker compose up -d`.
5. **Reverse proxy and HTTPS certificate:** on the VPS, run:

   ```sh
   sudo add-site <name> <port> [max_upload_size]
   ```

   For example, `sudo add-site it-tools 8085`.
