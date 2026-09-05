import { useSearchParams, URLSearchParamsInit } from "react-router";

export function useTypedSearchParams<T extends Record<string, string>>() {
    const [searchParams, setSearchParams] = useSearchParams();

    function getParam<K extends keyof T>(key: K): T[K] | null {
        return searchParams.get(key as string) as T[K] | null;
    }

    function setParams(newParams: Partial<T> | ((prev: URLSearchParams) => Partial<T>)) {
        if (typeof newParams === "function") {
            const resolved = newParams(searchParams);
            setSearchParams(resolved as URLSearchParamsInit);
        } else {
            setSearchParams(newParams as URLSearchParamsInit);
        }
    }

    return { getParam, setParams, searchParams };
}
