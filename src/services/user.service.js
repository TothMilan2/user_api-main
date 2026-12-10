const bcrypt = require('bcrypt');
const userRepository = require('../repositories/user.repository')
const roleRepository = require('../repositories/role.repository');
const AppError = require('../utils/AppError');
const SALT_ROUND = 10;
const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k)=> [k, obj[k]]));

const hasRole = (currentUser, name) => currentUser.roles.includes(name)

async function checkRoleNames(names){
    if(!Array.isArray(names) || names.length ===0){
        throw new AppError('Legalább egy szerepkör megadása kötelező!', 400);
    } ;

    const found = await roleRepository.findByNames(names);
    const unknown = names.filter((n) => !found.some((r) => r.name === n));

    if(unknown.length > 0) throw new AppError(`Ismeretlen szerepkör`, 400, unknown);
}








module.exports = {
    getAll(){
        return userRepository.findAll();
    }, 

    async getById(id){
        const user = await userRepository.findById(id);
        if (!user) throw new AppError('Felhasználó nem található', 404);
        return user;
    }, 

    async create({name, email, password, roles = ['user']}){
        if(!name || !email || !password) throw new AppError('A név, az e-mail, a jelszó kötelező!', 400);
        if(password.length < 6) throw new AppError('A jelszó legalább 6 karakter legyen!', 400);
        if(await userRepository.findByEmail(email)) throw new AppError('Ez az e-mail már foglalt!', 409);
        await checkRoleNames(roles);

        const hash = await bcrypt.hash(password, SALT_ROUND);
        return userRepository.create({name, email, password:hash}, roles);
    },


    async update(id, data, currentUser){
        if(!hasRole(currentUser, 'admin') && currentUser.id !== Number(id)){
            throw new AppError('Nincs jogosultságod!', 403);
        }
        
        const changes = pick(data, ['name', 'email', 'password']);

        if(changes.email){
            const existing = await userRepository.findByEmail(changes.email);
            if(existing && existing.id !== Number(id)) throw new AppError('Ez az email már foglalt!', 409);
        }
        if(changes.password){
            if(changes.password.length < 6 ) throw new AppError('A jelszó legalább 6 karakter legyen!', 400); 
            changes.password = await bcrypt.hash(changes.password, SALT_ROUND);
        }

        const user = await userRepository.update(id, changes);
        if(!user) throw new AppError ('Felhasználó nem található', 404);
        return user;
    },

    async remove(id){
        if(!(await userRepository.remove(id))) throw new AppError('Felhasználó nem található', 404)
    },

    async setRoles(id, roles, currentUser){
        await checkRoleNames(roles);
        if(currentUser.id === Number(id) && !roles.includes('admin')){
            throw new AppError('Nem veheted el saját magadtól az admin szerepkört!', 400);
        }
        const user = await userRepository.setRoles(id, roles);
        if(!user) throw new AppError('Felhasználó nem található', 404);
        return user;
    }
};