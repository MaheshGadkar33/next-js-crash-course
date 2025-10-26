const singleArticlepage = async ({ params }) => {
  //data fetch
  const { id } = await params;
  console.log(id);
  if (id == 1) {
    return <h1>This is page : {id}</h1>;
  } else if (id == 2) {
    return <h1>This is page : {id}</h1>;
  } else {
    return <h1>This is something else : {id}</h1>;
  }
  return <h1>This is singleArticlepage : {id}</h1>;
};

export default singleArticlepage;
