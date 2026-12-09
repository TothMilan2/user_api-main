const bcrypt = require('bcrypt');
const { sequelize, User, Role } = require('../models');



// érték helyett értékek tömbje
const roleNames = ['admin', 'user', 'editor'];
const users = [
    {
        name: 'Admin', email: 'admin@example.com', password: 'admin123', role: ['admin','user','editor']
    },
    {
        name: 'Teszt Elek', email: 'teszt@example.com', password: 'teszt123', role: ['user']
    },
    {
        name: 'Mekk Elek', email: 'mekk@example.com', password: 'mekk123', role: ['user','editor']
    }
];

(async () => {
   try {
        await sequelize.sync();
        for(const name of roleNames) {
            await Role.findOrCreate({where: {name}})
        }

        for(const u of users) {
            const [user] = await User.findOrCreate({
                where : {email: u.email},
                defaults: {name: u.name, email: u.email, password: await bcrypt.hash(u.password, 10)}
            });
            const roles = await Role.findAll({where: {name: u.roles}});
            await user.setRoles(roles);
            console.log(`${u.email} : ${u.roles.join(', ')}`)
        }
   }
   catch (error) {
        console.log('Seed hiba: ', error.message);
        process.exitCode = 1;
    }
    finally {
        await sequelize.close();
    }
})(); //IIFE 

