import mongoose from "mongoose";

mongoose.connect(
  "mongodb+srv://firstuser:firstuser123@cluster0.t5sfjpl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => {
  console.log("MongoDB Connected");
  process.exit(0);
})
.catch((err) => {
  console.error(err);
  process.exit(1);
});