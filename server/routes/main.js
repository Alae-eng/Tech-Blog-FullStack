const express=require('express');
const router=express.Router();
const Post=require('../models/Post');// we can use this model to insert and retrieve data

//Routes
/**
 * GET
 * HOME
 */
router.get('', async (req, res)=>{
    try{
        const locals={
            title: "NodeJs Blog",
            description: "Simple Blog created with NodeJs, Express."
        }
        let perPage=6;
        let page=req.query.page || 1;

        const data = await Post.aggregate([
            { $sort: { createdAt: -1 } }
        ])
            .skip(perPage * page - perPage)
            .limit(perPage);


        const count=await Post.countDocuments();
        const nextPage=parseInt(page) + 1;
        const hasNextPage=nextPage <= Math.ceil(count/perPage);

        res.render('index', {
            locals,
            data,
            current: page,
            nextPage: hasNextPage ? nextPage : null,
            currentRoute: '/'
        });



    }catch (error) {
    console.log(error);
    }
});

/**
 * GET
 * Post : id
 */
router.get('/post/:id', async (req, res)=>{
    try{
        let slug =req.params.id;

        const data=await Post.findById({ _id: slug}).lean();

        const locals={
            title: "NodeJs Blog",
            description: "Simple Blog created with NodeJs, Express.",
            currentRoute: `/post/${slug}`
        }
        res.render('post', {locals,data});
    }catch (error) {
        console.log(error);
    }
});

/**
 * Post
 * Post : searchBar
 */
router.post('/search', async (req, res)=>{
    try{
        const locals={
            title: "NodeJs Blog",
            description: "Simple Blog created with NodeJs, Express."
        }
        let searchTerm =req.body.searchTerm;
        const searchNoSpecialChar=searchTerm.replace(/[^a-zA-Z0-9]/g,"");
        const data=await Post.find({
            $or: [
                {title: {$regex: new RegExp(searchNoSpecialChar, 'i')}},
                {body: { $regex: new RegExp(searchNoSpecialChar, 'i')}}
            ]
    }).lean();


        res.render(searchTerm);
    }catch (error) {
        console.log(error);
    }
});









/*
router.get('', async (req, res)=>{
    const locals={F
        title: "NodeJs Blog",
        description: "Simple Blog created with NodeJs, Express."
    }


    try{
        const data=await Post.find().lean();
        res.render('index', {locals,data});
    }catch (error) {
    console.log(error);
    }
});
*/
/*function insertPostData(){
    Post.insertMany([
        {
            title: "Building a blog",
            body:"This is a body"
        },
        {
      title: "Building APIs with Node.js",
       body: "Learn how to use Node.js to build RESTful APIs using frameworks like Express.js"
     },
     {
       title: "Deployment of Node.js applications",
       body: "Understand the different ways to deploy your Node.js applications, including on-premises, cloud, and container environments..."
     },
     {
       title: "Authentication and Authorization in Node.js",
       body: "Learn how to add authentication and authorization to your Node.js web applications using Passport.js or other authentication libraries."
     }
    ])

}
insertPostData();

*/




router.get('/about', (req, res)=>{
    res.render('about', {
        currentRoute:'/about'
    });
});

router.get('/contact', (req, res)=>{
    res.render('contact', {
        currentRoute:'/contact'
    });
});

module.exports = router;