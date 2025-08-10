
import { useMemo } from 'react';
import { jobsAtom, messagingAtom, networkAtom, notificationsAtom, totalNotificationSelector } from './atoms'
import { RecoilRoot, useRecoilState, useRecoilValue } from 'recoil'

function App() {
  
  return <RecoilRoot>
       <MainApp/>
    </RecoilRoot>
  
}

function MainApp(){
  const networkNotificationCount = useRecoilValue(networkAtom);
  const jobsNotificationCount = useRecoilValue(jobsAtom);
  const notificationCount = useRecoilValue(notificationsAtom);
  const messagingAtomCount = useRecoilValue(messagingAtom);
  const totalNotificationCount = useRecoilValue(totalNotificationSelector); //for total notification count

  // const totalNotificationCount = useMemo(()=>{
  //   return networkNotificationCount + jobsNotificationCount + notificationCount + messagingAtomCount;
  // }, [networkNotificationCount, jobsNotificationCount, notificationCount, messagingAtomCount])
  
  return (
     <>
     <button>Home</button>

      <button>My network ({networkNotificationCount >= 100 ? "99+" : networkNotificationCount})</button>
      <button>Jobs {jobsNotificationCount}</button>
      <button>Notifications {notificationCount}</button>
      <button>Messaging {messagingAtomCount}</button>
 
      <button>Me ({totalNotificationCount})</button>
  </>
  )
}




export default App
