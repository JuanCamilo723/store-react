import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { ShoppingCartIcon } from '@heroicons/react/24/solid'
import { ShoppingCartContext } from '../../Context'

const Navbar = () => {

    const context = useContext(ShoppingCartContext);
    const activeStyle = 'underline underline-offset-4'

    return (
        <nav className='flex justify-between items-center fixed z-10 top-0 w-full py-5 px-8 text-sm font-light'>
            <ul className='flex items-center gap-3'>
                <li className='font-semibold text-lg'>
                    <NavLink
                        to='/'
                        onClick={() => context.setSearchByCategory()}>
                        Shopi
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/'
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        All
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/clothes'
                        onClick={() => context.setSearchByCategory('mensclothing')}
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        Men's clothing
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/electronics'
                        onClick={() => context.setSearchByCategory('electronics')}
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        Electronics
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/furnitures'
                        onClick={() => context.setSearchByCategory('jewelery')}
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        Jewelery
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/toys'
                        onClick={() => context.setSearchByCategory('womens clothing')}
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        Women's clothing
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/others'
                        onClick={() => context.setSearchByCategory('others')}
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        Others
                    </NavLink>
                </li>
            </ul>    
            <ul className='flex items-center gap-3'>
                <li className='text-black/60'>
                    correo@gmail.com
                </li>

                <li>
                    <NavLink
                        to='/my-orders'
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        My Orders
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/my-account'
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        My Account
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to='/sing-in'
                        className={({ isActive }) => isActive ? activeStyle : undefined}>
                        Sign In
                    </NavLink>
                </li>

                <li className='flex items-center'>
                    <ShoppingCartIcon className='w-6 h-6' />
                    <div>
                        {context.cartProducts.length}
                    </div>
                </li>
            </ul>   
        </nav>
    )
}

export default Navbar;