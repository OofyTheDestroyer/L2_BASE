function ipv4Parser(ip, mask){
  
   function ToInt(dotted) {
    return dotted.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0);
  }
  function ToDottedDecimal(int) {
    return [
      (int >>> 24) & 0xFF,
      (int >>> 16) & 0xFF,
      (int >>> 8) & 0xFF,
      int & 0xFF
    ].join('.');
  }

  const ipInt = ToInt(ip);
  const maskInt = ToInt(mask);

  // Compute network address
  const networkInt = ipInt & maskInt;

  // Compute host identifier
  const hostInt = ipInt & (~maskInt);

  // Convert back to dotted-decimal notation
  const networkAddress = ToDottedDecimal(networkInt);
  const hostIdentifier = ToDottedDecimal(hostInt);

  return [networkAddress, hostIdentifier];
  return (netblock,HostId);
}