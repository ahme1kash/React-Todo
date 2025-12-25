import {Component} from 'react'

class TodoItem extends Component {
  handleDelete = () => {
    const {deleteToDo, alltodos} = this.props
    const {id} = alltodos
    deleteToDo(id)
  }

  render() {
    const {title} = this.props.alltodos
    return (
      <>
        <li className="todo-div">
          <p>{title}</p>

          <button type="button" onClick={this.handleDelete}>
            Delete
          </button>
        </li>
      </>
    )
  }
}
export default TodoItem
