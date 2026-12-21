import { useGetTodosQuery } from "../services/global.services";

const Posts = () => {
    const { data } = useGetTodosQuery({});
    console.log("posts data", data);

    return (
        <div>
            <h1>Sample API</h1>
        </div>
    );
};

export default Posts;
