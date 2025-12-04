import React,{useEffect,useState} from 'react'
import { backup_list } from '../../services/backups_services'
const BackupList = () => {
  const [backups, setBackups] = useState([]);

  useEffect(() => {
    const getBackups = async () => {
      const data = await backup_list();
      setBackups(data);
      console.log(data);
    };
    getBackups();
  }, []);

  return (
    <div>
      <h2>Backup List</h2>
      <ul>
        {backups.map((backup) => (
          <li key={backup.id}>
            {backup.name} 
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BackupList