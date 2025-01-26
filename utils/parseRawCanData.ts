export default function (data) {
  if (!validateCanString(data)) {
    return null;
  }

  const [id, rtr, ide, dlc, ...dataArray] = data.split(',');
  return { id, rtr, ide, dlc, dataArray };
}
