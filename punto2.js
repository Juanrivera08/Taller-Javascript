function describeUser(usuario) {
  return `El usuario ${usuario.nombre} tiene el rol de ${usuario.rol}.`;
}

console.log(describeUser({nombre: 'Ana', rol: 'administrador'}));
