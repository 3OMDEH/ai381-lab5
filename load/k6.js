import http from 'k6/http';
import { check, sleep } from 'k6';

// Run against the Gateway: k6 run -e BASE_URL=http://127.0.0.1 load/k6.js
export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '90s', target: 30 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1000'],
  },
};

const customers = [
  { tenure_months: 5, monthly_charges: 89.9, contract: 'month-to-month', internet_service: 'fiber', support_calls: 3 },
  { tenure_months: 48, monthly_charges: 54.5, contract: 'one-year', internet_service: 'dsl', support_calls: 0 },
  { tenure_months: 12, monthly_charges: 110.0, contract: 'month-to-month', internet_service: 'fiber', support_calls: 6 },
];

export default function () {
  const customer = customers[Math.floor(Math.random() * customers.length)];
  const response = http.post(`${__ENV.BASE_URL || 'http://127.0.0.1'}/predict`, JSON.stringify(customer), {
    headers: { 'Content-Type': 'application/json' },
  });
  check(response, {
    'prediction returns 200': (r) => r.status === 200,
    'prediction contains probability': (r) => r.json('churn_probability') !== undefined,
  });
  sleep(0.2);
}
