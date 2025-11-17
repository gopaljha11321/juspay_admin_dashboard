import { AVATAR_COLORS } from "../constants/paymentsTable.constants";

/**
 * Generate initials from a person's name
 * @param name - The full name
 * @returns The initials (max 2 characters)
 */
export const getInitials = (name: string): string => {
  if (!name) return "";

  const parts = name.split(" ");
  return parts
    .map((part) => part?.[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Generate a consistent avatar color based on a person's name
 * @param name - The full name
 * @returns A hex color code
 */
export const getAvatarColor = (name: string): string => {
  if (!name) return AVATAR_COLORS[0];

  const index = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
};
