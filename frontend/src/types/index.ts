export interface Website {
  id: number;
  name: string;
  url: string;
  method: string;
  expected_status: number;
  headers?: { [key: string]: string };
  enabled: boolean;
}

export interface WebsiteStats {
  website_name: string;
  url: string;
  total_checks: number;
  successful_checks: number;
  uptime_percent: number;
  avg_response_time: number;
  last_check: string;
  last_status: string;
}

export interface WebsiteFormData {
  name: string;
  url: string;
  method: string;
  expected_status: number;
  headers?: { [key: string]: string };
}

export interface MonitorLog {
  id: number;
  website_name: string;
  url: string;
  status: number;
  response_time: number;
  is_up: boolean;
  error: string;
  message: string;
  timestamp: string;
}

export interface WebsiteWithStats extends Website {
  stats?: WebsiteStats;
}
