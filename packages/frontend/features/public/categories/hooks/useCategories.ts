
import { useQuery } from "@tanstack/react-query";
import {
    fetchCategories,
    fetchCategoryById,
} from "@/features/public/categories/api/fetchCategories";
import type { Category } from "@/features/public/categories/types";

export function useCategories(initialData?: Category[]) {
    return useQuery({
        queryKey: ["categories"],
        queryFn: fetchCategories,
        staleTime: 5 * 60 * 1000,
        gcTime: 60 * 60 * 1000,
        retry: 1,
        initialData,
    });
}

export function useCategory(id: string) {
    return useQuery({
        queryKey: ["category", id],
        queryFn: () => fetchCategoryById(id),
        enabled: !!id,
    });
}
