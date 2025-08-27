import BarChart from "./components/BarChart"

const Home = () => {
  
  return (
    <div>
      <BarChart title={'三大框架使用度'} ydata={[20,70,35]}/>
      <BarChart title={'三大框架满意度'} ydata={[10,40,70]}/>
    </div>
  )
}

export default Home