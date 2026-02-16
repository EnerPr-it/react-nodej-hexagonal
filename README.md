# Demo
## 🚀 Scripts para construccion y ejecucion

```bash
# Construccion del backend
    sudo docker compose up --build


# Construccion de frontend
    sudo docker compose up --build

# si se utilizo versiones anteriores se recomienda eliminar los contenedores y los volumenes
    sudo docker rm $(sudo docker ps  -a)
    sudo docker volume rm $(sudo docker volume ls -q)
# si ya todo esta construido solo se debe  ejecutar 
    sudo docker compose up
```

**Aclaracion**: Se debe actualizar el  docker compose a la version mas actualizada y estable.

**Usuarios de prueba**:
```json
{
  "email": "usuariox2@mail.com",
  "password": "123456"
}
```

```json
{
  "email": "usuario2@mail.com",
  "password": "123456"
}
```

Mira la demostración de la aplicación aquí: https://drive.google.com/file/d/1i4u9Qo2YCt6YSkne1QCVjBc86ECceGOl/view?usp=sharing
