
export const fetchUser = async (user) =>{
 const res = await fetch(`https://api.github.com/users/${user}`);

   if(!res.ok){
      throw new Error("User not found");
   }
  
   
  return res.json();
}