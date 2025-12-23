
const Blog=require ("../models/blog.model")
async function fetch(req,res){
    const bData = await Blog.findById(req.params.id).select("-__v")  // select * from blogs;
    res.json({
        blogs: bData
    })
}

module.exports = fetch