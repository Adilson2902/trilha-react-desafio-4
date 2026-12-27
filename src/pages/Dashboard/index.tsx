import { Component } from 'react';

import Header from '../../components/Header';
import api from '../../services/api';
import Food from '../../components/Food';
import ModalAddFood from '../../components/ModalAddFood';
import ModalEditFood from '../../components/ModalEditFood';
import { FoodsContainer } from './styles';

interface iFood 
{
  id: number;
  name: string;
  description: string;
  available: boolean;
  price: string;
  image: string;
}

interface iStateDashboard
{
  foods: iFood[];
  query: string;
  loading: boolean;
  error: string;
  editingFood: iFood;
  modalOpen: boolean;
  editModalOpen: boolean;
}

interface iProps {

}

class Dashboard extends Component<iProps,iStateDashboard> {
  constructor(props:iProps) {
    super(props);
    this.state = {
      foods: [],
      query: '',
      loading: true,
      error: '',
      editingFood: {} as iFood,
      modalOpen: false,
      editModalOpen: false,
    }
  }

  componentDidMount() {
    this.loadFoods();
  }

  loadFoods = async () => {
    this.setState({ loading: true, error: '' });
    try {
      const response = await api.get('/foods');
      this.setState({ foods: response.data, loading: false });
    } catch {
      this.setState({ loading: false, error: 'Não foi possível consultar o cardápio.' });
    }
  }

  handleAddFood = async (food: iFood) => {
    const { foods } = this.state;

    try {
      const response = await api.post('/foods', {
        ...food,
        available: true,
      });

      this.setState({ foods: [...foods, response.data] });
    } catch (err) {
      this.setState({ error: 'Não foi possível salvar o prato. Confira a conexão.' });
    }
  }

  handleUpdateFood = async (food: iFood) => {
    const { foods, editingFood } = this.state;

    try {
      const foodUpdated = await api.put(
        `/foods/${editingFood.id}`,
        { ...editingFood, ...food },
      );

      const foodsUpdated = foods.map(f =>
        f.id !== foodUpdated.data.id ? f : foodUpdated.data,
      );

      this.setState({ foods: foodsUpdated });
    } catch (err) {
      this.setState({ error: 'Não foi possível salvar o prato. Confira a conexão.' });
    }
  }

  handleDeleteFood = async (id: number) => {
    const { foods } = this.state;

    if (!window.confirm('Remover este prato do cardápio?')) return;
    try {
      await api.delete(`/foods/${id}`);
    } catch {
      this.setState({ error: 'Não foi possível remover o prato.' });
      return;
    }

    const foodsFiltered = foods.filter(food => food.id !== id);

    this.setState({ foods: foodsFiltered });
  }

  toggleModal = () => {
    const { modalOpen } = this.state;

    this.setState({ modalOpen: !modalOpen });
  }

  toggleEditModal = () => {
    const { editModalOpen } = this.state;

    this.setState({ editModalOpen: !editModalOpen });
  }

  handleEditFood = (food: iFood) => {
    this.setState({ editingFood: food, editModalOpen: true });
  }

  render() {
    const { modalOpen, editModalOpen, editingFood, foods, query, loading, error } = this.state;
    const normalize = (value: string) => value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const visible = foods.filter(food => normalize(food.name + ' ' + food.description).includes(normalize(query)));

    return (
      <>
        <Header openModal={this.toggleModal} />
        <ModalAddFood
          isOpen={modalOpen}
          setIsOpen={this.toggleModal}
          handleAddFood={this.handleAddFood}
        />
        <ModalEditFood
          isOpen={editModalOpen}
          setIsOpen={this.toggleEditModal}
          editingFood={editingFood}
          handleUpdateFood={this.handleUpdateFood}
        />

        <FoodsContainer data-testid="foods-list">
          <section className="menu-search">
            <h1>Cardápio</h1>
            <input type="search" value={query} placeholder="Prato ou ingrediente" aria-label="Buscar no cardápio"
              onChange={event => this.setState({query: event.target.value})} />
            <p role="status">{loading ? 'Carregando…' : visible.length ? `${visible.length} prato(s)` : 'Nenhum prato encontrado.'}</p>
            {error && <p role="alert">{error} <button type="button" onClick={this.loadFoods}>Recarregar</button></p>}
          </section>
          {visible.map(food => (
              <Food
                key={food.id}
                food={food}
                handleDelete={this.handleDeleteFood}
                handleEditFood={this.handleEditFood}
              />
            ))}
        </FoodsContainer>
      </>
    );
  }
};

export default Dashboard;
