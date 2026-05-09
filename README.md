# Distribution Point Manager

A premium web application for managing humanitarian aid distribution points, built with Flask and Supabase.

## Features
- **Modern Dashboard**: Real-time monitoring of active distribution points.
- **Supabase Integration**: Cloud storage for persistent data.
- **Responsive Design**: Premium UI with micro-animations and smooth transitions.
- **Dynamic Status**: Track availability, limited supplies, and closures.

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd distribution-point-manager
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Supabase**:
   - Create a table named `distribution_points` in Supabase.
   - Rename `.env.example` to `.env`.
   - Fill in your `SUPABASE_URL` and `SUPABASE_KEY` (Anon Key).

4. **Run the server**:
   ```bash
   python app.py
   ```

5. **Access the app**:
   Open [http://127.0.0.1:8080](http://127.0.0.1:8080) in your browser.
