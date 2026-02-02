import { prisma } from "./prisma.js";
async function main() {
    //create user 
    const user = await prisma.user.create({
        data: {
            name: "Shubham",
            email: 'shubham@gmail.com',
        },
    });
    console.log("created user:", user);
    // create post
    await prisma.post.create({
        data: {
            title: "Hello prisma 7",
            content: "vs code ",
            userId: user.id
        }
    });
    //fetch the user with the post ...
    const users = await prisma.user.findMany({
        include: { post: true }
    });
    console.log("user with the post:", JSON.stringify(users, null, 2));
}
main();
//# sourceMappingURL=index.js.map