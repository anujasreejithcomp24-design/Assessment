import React from 'react'
import{useForm}from'react-hook-form'
import { useNavigate } from 'react-router-dom'

const Addproduct = () => {
  const{register,handleSubmit,reset}=useForm()
  const onSubmit= async(data)=>{
    console.log (data)
  const response= await fetch("http://localhost:3000/product",{
      method :"POST",
      headers :{
        "Content-type":"application/json"
      
    },
    body:JSON.stringify(data)
  })
    if(!response.ok){
      throw new ERROR ("Failed to add product")
    }
    alert('Product Added!')
    reset()
    Navigate('/products') // go to Product page on client side
  
  }
  return (
    <div className='flex justify-center items-center min-h-screen bg-blue-300'>
      <form className='bg-amber-200 p-6 rounded-1g w-96 space-y-4' onSubmit={handleSubmit(onSubmit)}>
        <h2 className='text=x1 font-serif text-center'> Add product </h2>

      <input
      Placeholder='Enter Product Name'
      className='w-full border p-2 rounded'
      {...register("name")}/>
    

      <input
      placeholder='Enter product Price'
      className='w-full border p-2 rounded'
      {...register("price")}/>

      <input
      placeholder='Enter Product image'
      className='w-full border p-2 rounded'
      {...register("image")}/>
      
      <textarea
      placeholder='Enter Product description'
      className='w-full border p-2 rounded h-24'
      {...register("description")}/>
       <button className='w-full bg-amber-200 hover:bg-amber-300 text-white py-2 rounded'>Add product
  </button>

      </form>
    </div>
  )
}

export default Addproduct
