import { Contact, Mail, BriefcaseBusiness, Globe, MapPin, User } from 'lucide-react'
import React from 'react'

const PersonalInfoForm = ({data,onChange,removeBackground,setRemoveBackground}) => {
    const handleChange=(field,value)=>{
        onChange({...data, [field]:value})
    }
    const fields=[
        {key:"full_name", lable:"Full Name", icon:User, type:"text", required:true},
        {key:"email", lable:"Email Address", icon:Mail, type:"email", required:true},
        {key:"phone", lable:"Phone Number", icon:User, type:"tel", required:true},
        {key:"location", lable:"Location", icon:MapPin, type:"text" },
        {key:"profession", lable:"Profession", icon:BriefcaseBusiness, type:"text" },
        {key:"linkedin", lable:"Linkedin Profile", icon:Contact, type:"url" },
        {key:"website", lable:"Personal Website", icon:Globe, type:"url" },
    ]
  return (
    <div>
      <h3 className='text-lg font-medium text-gray-900'>Personal Information</h3>
      <p className='text-sm text-gray-600'>Get started with the personal information</p>
      <div className='flex items-center gap-2'>
        <label>
            {
                data.image ? (
                    <img src={typeof data.image === 'string' ? data.image : URL.createObjectURL(data.image)} alt="UserImg"
                    className='w-16 h-16 rounded-full object-cover mt-5 ring ring-slate-300 hover:opacity-80' />
                ): (
                    <div className='inline-flex items-center gap-2 mt-5 text-slate-600 hover:text-slate-700 cursor-pointer'>
                        <User className='size-10 p-2 border rounded-full'/>
                        upload user image
                    </div>
                )
            }
            <input type="file" accept='image/jpeg , image/png ' className='hidden' onChange={(e)=>handleChange("image",e.target.files[0])} />
        </label>
        {data.image && (
            <div className='flex flex-col gap-1 pl-4 text-sm'>
                <p>Remove Background</p>
                <label className='relative inline-flex gap-3 items-center cursor-pointer text-gray-900'>
                    <input type="checkbox" className='sr-only peer' onChange={()=>setRemoveBackground(prev => !prev)} checked={removeBackground} />
                    <div className='w-9 h-5 bg-slate-300 rounded-full peer peer-checked:bg-indigo-600 transition-colors duration-300'>
                    </div>
                    <span className='dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4'></span>
                </label>
            </div>
        )}
      </div>
        {fields.map((field)=>{
            const Icon=field.icon;
            return(
                <div key={field.key} className='space-y-1 mt-5 '>
                    <label className='flex items-center gap-2 text-sm font-medium text-gray-600'>
                        <Icon className="size-4"/>
                        {field.lable}
                        {field.required && <span className='text-red-500'>*</span> }
                    </label>
                    <input type={field.type} value={data[field.key ] || ""} onChange={(e)=>handleChange(field.key,e.target.value)} className='mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm' placeholder={`Enter your ${field.lable.toLowerCase()}`} required={field.required}  />
                </div>
            )
        })}
    </div>
  )
}

export default PersonalInfoForm
