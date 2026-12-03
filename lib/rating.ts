export function batasBintang(status: string): number[] {
  if (status === 'Completed') return [3, 4, 5];
  if (status === 'Tidak Finish') return [1, 2, 3];
  return []; 
}