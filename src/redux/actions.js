export const addComment = (comments) => ({
  type: "ADD_COMMENT",
  payload: comments
});

export const DelateUser = (index) => ({
  type: "DALATE_USER",
  payload: index,
});

export const FavariteUser = (index) => ({
  type: "FAVARITE_USER",
  payload: index,
});

export const FilteredUser = (name) => ({
  type: "FILTERED_USER",
  payload: name,
});