/* eslint-disable @typescript-eslint/no-explicit-any */

declare module "remoteApp/*" {
  const component: React.ComponentType<any>;
  export default component;
}

// Agrega más declaraciones para otros remotos según necesites
// declare module "otroRemoto/*" {
//   const component: React.ComponentType<any>;
//   export default component;
// }
