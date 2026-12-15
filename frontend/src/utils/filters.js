export const FILTERS=[
    {key:"ALL",label:"Dashboard"},
    {key: "OPEN",label:"Open"},
    {key: "IN_PROGRESS",label:"In progress"},
    {key: "RESOLVED",label:"Resolved"},
    {key: "CLOSED",label:"Closed"},
];

export const filterLabel=(key)=>
    FILTERS.find((f)=> f.key === key)?.label || "Dashboard";

export function countByStatus(list){
    const counts ={ALL: list.length,OPEN:0,IN_PROGRESS:0,RESOLVED:0,CLOSED:0};
    list.forEach((c)=> {
        const status =String (c.status || "" ).toUpperCase().trim();
        if (counts[c.status] !== undefined) counts[c.status]+=1;

    });
    return counts;

}

export function applyFilters(list,filter,search){
    const q=search.trim().toLowerCase();
    return list.filter((c) =>{
        if (filter !== "ALL" && c.status !== filter) return false;
        if (!q) return true;
        const text=[c.title,c.description,c.category,c.user?.name,c.user?.email]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
        return text.includes(q);
    })
}