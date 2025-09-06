// "use client";

// import { useUser } from "@clerk/nextjs";
// import { useMutation } from "convex/react";
// import React, { useEffect } from "react";
// import { api } from "../../convex/_generated/api";

// function Provider({ children }: any) {
//   const { user } = useUser();
//   const CreateUser = useMutation(api.users.CreateNewUser);

//   useEffect(() => {
//     user && CreateNewUser();
//   }, [user]);

//   const CreateNewUser = async () => {
//     if (user) {
//       const result = await CreateUser({
//         email: user?.primaryEmailAddress?.emailAddress ?? "",
//         imageUrl: user?.imageUrl,
//         name: user?.fullName ?? "",
//       });
//       console.log("Result:", result);
//     }
//   };

//   return <div>{children}</div>;
// }

// export default Provider;

"use client";

import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import React, { useEffect } from "react";
import { api } from "../../convex/_generated/api";

function Provider({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const createUser = useMutation(api.users.CreateNewUser);

  useEffect(() => {
    if (user) {
      createUser({
        email: user?.primaryEmailAddress?.emailAddress ?? "",
        imageUrl: user?.imageUrl ?? "",
        name: user?.fullName ?? "",
        clerkId: user.id, // Pass Clerk user ID
      }).then((result) => console.log("Result:", result));
    }
  }, [user, createUser]);

  return <div>{children}</div>;
}

export default Provider;
