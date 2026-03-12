const outerfunction = () => {
  const outer = "outer function";
  console.log(outer);
  const innderfunction = () => {
    const inner = "inner function";
    console.log(inner);
    console.log(outer);
  };
  innderfunction();
};
outerfunction();
