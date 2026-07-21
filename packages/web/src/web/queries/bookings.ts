import { useMutation } from "@tanstack/react-query";
import { orpc } from "../lib/api";

export function useCreateBooking() {
  return useMutation(orpc.bookings.create.mutationOptions());
}
