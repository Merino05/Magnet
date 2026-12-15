import {Component} from 'react'
import ui from '../../data/ui'
export default class ErrorBoundary extends Component{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    if(!this.state.failed)return this.props.children
    return <div role="alert" className="p-10 text-center"><p>{ui.error}</p><button onClick={()=>location.reload()} className="mt-4 rounded-full bg-brand px-5 py-2 text-white">{ui.retry}</button></div>
  }
}
