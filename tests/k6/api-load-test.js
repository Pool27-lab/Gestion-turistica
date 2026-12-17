import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
    stages: [
        { duration: "10s", target: 5 },
        { duration: "20s", target: 10 },
        { duration: "20s", target: 20 },
        { duration: "10s", target: 0 },
    ],
    thresholds: {
        http_req_duration: ["p(95)<3000"],
        http_req_failed: ["rate<0.01"],
        checks: ["rate>0.99"],
    },
};

const BASE_URL = "http://localhost:3000/api";

export default function () {

    const health = http.get(`${BASE_URL}/health`);

    check(health, {
        "Health: HTTP 200": (r) => r.status === 200,
    });

    sleep(1);

    const atractivos = http.get(
        `${BASE_URL}/consultas-turisticas/atractivos`
    );

    check(atractivos, {
        "Atractivos: HTTP 200": (r) => r.status === 200,
    });

    sleep(1);

    const establecimientos = http.get(
        `${BASE_URL}/consultas-turisticas/establecimientos`
    );

    check(establecimientos, {
        "Establecimientos: HTTP 200": (r) => r.status === 200,
    });

    sleep(1);

    const eventos = http.get(
        `${BASE_URL}/consultas-turisticas/eventos`
    );

    check(eventos, {
        "Eventos: HTTP 200": (r) => r.status === 200,
    });

    sleep(1);
}
