import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';


export default function WinnerModal({winner, handleClose}) {

    const navigate = useNavigate();

    const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    };

    const handleButtonClick = () => {
      handleClose();
      navigate('/')
    }

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
        disableEscapeKeyDown
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h2">
              {`${winner} is the winner`}
            </Typography>
            <button 
              onClick={()=>handleButtonClick()}
              className='border-4 border-black w-fit p-2 font-bold hover:bg-amber-950 hover:text-gray-100 transition-all delay-300 cursor-default select-none'
            >
              Home
            </button>
          </Box>
        </Fade>
      </Modal>
    </div>
  )
}
