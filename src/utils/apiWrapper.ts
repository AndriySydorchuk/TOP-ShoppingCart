export async function apiWrapper<T>(url: string, config?: RequestInit): Promise<T> {
    const response = await fetch(url, config);

    if (!response.ok) throw new Error(`API error: ${response.statusText}`);

    return response.json();
}