import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 2,
  duration: '15s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500']
  }
};

export default function () {
  const response = http.get('https://jsonplaceholder.typicode.com/posts/1');
  check(response, {
    'status is 200': (r) => r.status === 200,
    'content type is JSON': (r) => (r.headers['Content-Type'] || '').includes('application/json')
  });
  sleep(1);
}
