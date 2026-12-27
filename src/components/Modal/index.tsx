import { Component, ReactNode } from 'react';
import ReactModal from 'react-modal';

interface iProps{
  isOpen: boolean;
  children: ReactNode;
  setIsOpen: () => void;
}

interface iState {
  modalStatus: boolean;
}

class Modal extends Component<iProps, iState> {
  constructor(props: iProps) {
    super(props);

    const { isOpen } = this.props;
    this.state = {
      modalStatus: isOpen
    }
  }

  componentDidUpdate(prevProps: iProps) {
    const { isOpen } = this.props;

    if (prevProps.isOpen !== isOpen) {

      this.setState({ modalStatus: isOpen })
    }
  }

  render() {
    const { children, setIsOpen } = this.props;
    const { modalStatus } = this.state;

    return (
      <ReactModal
        contentLabel="Dados do prato"
        shouldCloseOnOverlayClick
        onRequestClose={setIsOpen}
        isOpen={modalStatus}
        ariaHideApp={false}
        style={{
          content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            background: '#F0F0F5',
            color: '#000000',
            borderRadius: '8px',
            width: 'min(736px, 94vw)',
            maxHeight: '90vh',
            overflowY: 'auto',
            border: 'none',
          },
          overlay: {
            backgroundColor: '#121214e6',
          },
        }}
      >
        {children}
      </ReactModal>
    );
  }
};

export default Modal;
