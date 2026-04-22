# API Endpoints

## Public

- `GET /` - root status message
- `GET /api/v1/public/health` - API health check
- `POST /api/v1/public/contact` - create recruiter contact message
- `POST /api/v1/public/interview-request` - create interview request
- `POST /api/v1/public/comments` - create recruiter comment

## Admin

- `POST /api/v1/admin/login` - authenticate admin user
- `GET /api/v1/admin/dashboard` - fetch contacts, interviews, and comments

