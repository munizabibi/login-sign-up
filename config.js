import  {createClient} from 'https://esm.sh/@supabase/supabase-js'

const supaURL = 'https://lyzjmcgqveleljptqvpk.supabase.co'
const supaKey = 'KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx5emptY2dxdmVsZWxqcHRxdnBrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzNTU2NjgsImV4cCI6MjA3NTkzMTY2OH0.wIzJLgAptxJUMDxAa9uah5AljIO8dzKdXd90i_1Ym9k'


//intialize
const supabase = createClient(supaURL,supaKey)

console.log(supabase);

export default supabase;