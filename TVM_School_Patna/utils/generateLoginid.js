// // //utils/generateLoginId.js


// export const generateLoginId = (role, existingIds = []) => {
//   let prefix;
  
//   switch (role) {
//     case "student": prefix = "STU"; break;
//     case "teacher": prefix = "TCH"; break;
//     case "admin": prefix = "ADM"; break;
//     default: prefix = "USR";
//   }
  
//   let maxNum = 0;
//   existingIds.forEach(id => {
//     if (id.startsWith(prefix)) {
//       const num = parseInt(id.substring(3));
//       if (!isNaN(num) && num > maxNum) maxNum = num;
//     }
//   });
  
//   const newNum = maxNum + 1;
//   return `${prefix}${String(newNum).padStart(4, "0")}`;
// };

// export const generateRandomPassword = () => {
//   const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//   let password = "";
//   for (let i = 0; i < 8; i++) {
//     password += chars.charAt(Math.floor(Math.random() * chars.length));
//   }
//   return password;
// };
export const generateLoginId = (role, existingIds = []) => {
    let prefix;
    
    switch (role) {
        case "student": prefix = "STU"; break;
        case "teacher": prefix = "TCH"; break;
        case "admin": prefix = "ADM"; break;
        default: prefix = "USR";
    }
    
    let maxNum = 0;
    
    if (existingIds && existingIds.length > 0) {
        existingIds.forEach(id => {
            if (id && id.startsWith(prefix)) {
                const num = parseInt(id.substring(3));
                if (!isNaN(num) && num > maxNum) {
                    maxNum = num;
                }
            }
        });
    }
    
    const newNum = maxNum + 1;
    const paddedNum = String(newNum).padStart(4, "0");
    const generatedId = `${prefix}${paddedNum}`;
    
    console.log(`Generated ${role} ID: ${generatedId}`);
    
    return generatedId;
};

export const generateRandomPassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let password = "";
    for (let i = 0; i < 8; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
};