import { Geist } from "next/font/google";
import { IPost } from "@/types/modules/post";
import { GetServerSideProps, NextPage } from "next";
import PostRepository from "@/repositories/modules/post";
import { apiPlaceholder } from "@/configs/api";
import { createSsrInstance } from "@/utils/axios";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

interface HomeProps {
  posts: IPost[];
}

const Home: NextPage<HomeProps> = ({ posts }) => {
  // const api = useRepositories();
  // const [posts, setPosts] = useState<IPost[]>([]);

  // useEffect(() => {
  //   const getPosts = async () => {
  //     const res = await api.post.getPosts();
  //     setPosts(res.data ?? []);
  //   };
  //   getPosts();
  // }, [api.post]);

  return (
    <div className={`${geistSans.className} p-6`}>
      <ul>
        {posts.map((post, index) => {
          return (
            <li key={post.id}>
              {index + 1}. {post.title}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async ({ req }) => {
  const postRepos = new PostRepository(createSsrInstance(apiPlaceholder, req));
  const res = await postRepos.getPosts();

  return {
    props: {
      posts: res.data,
    },
  };
};

export default Home;
