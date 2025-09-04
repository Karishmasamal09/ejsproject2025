const User = require('./models/User');
const bcrypt = require('bcrypt');

async function makeAdmin(){
    try {
        let user = await User.findOne({email: 'karishmasamal5@gmail.com'});
        if(user) {
            console.log("User updated....");
        } else {
        let user = new User();
        user.firstName = 'Karishma';
        user.lastName = 'samal';
        user.email = 'karishmasamal5@gmail.com';
        let encryptedPassword = bcrypt.hashSync('karishma5', 10);
        user.password = encryptedPassword;
        user.userType = 'Admin';
        await user.save();
        }
    } catch (error) {
        console.log(error);
    }
}

module.exports = makeAdmin;