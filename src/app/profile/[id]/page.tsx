/*export default function UserProfile({params}:any){
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
       <h1>Let's get into</h1>
       <hr/>
       <hr/>
       <hr/>
       <p className="text-4xl">AI 
        <span className="p-1 rounded bg-orange-500 text-black">
        {params.id}
        </span>
        </p>
        </div>
    )
}
    */
   export default function UserProfile({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Let's get into</h1>
      <hr />
      <p className="text-4xl">
        AI{" "}
        <span className="p-1 rounded bg-orange-500 text-black">
          {params.id}
        </span>
      </p>
    </div>
  );
}
