export default function (data) {
  if (!validateCanString(data)) {
    return null;
  }

  const [id, rtr, ide, ...dataArray] = data.split(',');
  return { id, rtr, ide, dataArray };
}
