export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let collection_1_index = 0; //index of collection_1
  let collection_2_index = 0; //index of collection_2
  let collection_3_index = collection_3.length - 1; //index of collection_3

  while (collection_1_index < collection_1.length || collection_2_index < collection_2.length || collection_3_index >= 0) {
    const val1 = collection_1_index < collection_1.length ? collection_1[collection_1_index] : Infinity;
    const val2 = collection_2_index < collection_2.length ? collection_2[collection_2_index] : Infinity;
    const val3 = collection_3_index >= 0 ? collection_3[collection_3_index] : Infinity;
    //if any of these index not witin size of each collection it will set default value to infinity

    if (val1 <= val2 && val1 <= val3) {
      result.push(val1);
      collection_1_index++;
    } else if (val2 <= val1 && val2 <= val3) {
      result.push(val2);
      collection_2_index++;
    } else {
      result.push(val3);
      collection_3_index--;
    }
  }

  return result;
}