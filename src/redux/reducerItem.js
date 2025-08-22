const initialState = {
    number: "Hello",
    comments: [],
    filteredComments: [],
    like: false
};

const itemReducer = (state = initialState, action) => {
    switch (action.type) {
        case "ADD_COMMENT":
            return {
                ...state,
               comments: [...state.comments, action.payload]
            }
        case "DALATE_USER":
            const newComments = state.comments.filter((item, index) => index !== action.payload);
            return {
                ...state,
                comments: newComments
            }
        case "FAVARITE_USER":
            const updatedComments = state.comments.map((item, index) => {
                if (index === action.payload) {
                    return { ...item, like: !item.like };
                }
                return item;
            });
            case "FILTERED_USER": 
                const filtered = state.comments.filter((item) => {
                    if(item === action.payload){
                        return {...state, comments: filtered}
                    }
                })
            return {
                ...state,
                comments: updatedComments
            }


        default:
            return state;
    };
}

    ;

export default itemReducer;