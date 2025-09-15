import React, { useEffect, useState } from "react";
import { useUserAuth } from "../../hooks/useUserAuth";
import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import moment from "moment";
import { addThousandsSeparator } from "../../utils/helper";
import InfoCard from "../../components/Cards/InfoCard";
import { LuArrowRight } from "react-icons/lu";
import TaskListTable from "../../components/TaskListTable";
import CustomPieChart from "../../components/Charts/CustomPieChart";
import CustomBarChart from "../../components/Charts/CustomBarChart";
import PageTransition from "../../components/PageTransition";
import FadeIn from "../../components/FadeIn";

const COLORS = ["#8D51FF", "#00B8DB", "#7BCE00"];


const Dashboard = () => {
  useUserAuth();

  const { user } = useContext(UserContext);

  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
  const [barChartData, setBarChartData] = useState([]);


  // Prepare Chart Data
  const prepareChartData = (data) => {
    const taskDistribution = data?.taskDistribution || null;
    const taskPriorityLevels = data?.taskPriorityLevels || null;

    const taskDistributionData = [
      { status: "Pending", count: taskDistribution?.Pending || 0 },
      { status: "In Progress", count: taskDistribution?.InProgress || 0 },
      { status: "Completed", count: taskDistribution?.Completed || 0 },
    ];

    setPieChartData(taskDistributionData);

    const PriorityLevelData = [
      { priority: "Low", count: taskPriorityLevels?.Low || 0 },
      { priority: "Medium", count: taskPriorityLevels?.Medium || 0 },
      { priority: "High", count: taskPriorityLevels?.High || 0 },
    ];

    setBarChartData(PriorityLevelData);
  };

  const getDashboardData = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.TASKS.GET_DASHBOARD_DATA
      );
      if (response.data) {
        setDashboardData(response.data);
        prepareChartData(response.data?.charts || null)
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const onSeeMore = ()=>{
    navigate('/admin/tasks')
  }

  useEffect(() => {
    getDashboardData();

    return () => {};
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <PageTransition>
        <div className="card my-5 animate-fade-in-up">
          <div>
            <div className="col-span-3">
              <FadeIn delay={100}>
                <h2 className="text-xl md:text-2xl text-gray-900 dark:text-white">Good Morning! {user?.name}</h2>
                <p className="text-xs md:text-[13px] text-gray-400 dark:text-gray-500 mt-1.5">
                  {moment().format("dddd Do MMM YYYY")}
                </p>
              </FadeIn>
            </div>
          </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mt-5">
          <FadeIn delay={200} direction="up">
            <InfoCard
              label="Total Tasks"
              value={addThousandsSeparator(
                dashboardData?.charts?.taskDistribution?.All || 0
              )}
              color="bg-primary"
            />
          </FadeIn>

          <FadeIn delay={300} direction="up">
            <InfoCard
              label="Pending Tasks"
              value={addThousandsSeparator(
                dashboardData?.charts?.taskDistribution?.Pending || 0
              )}
              color="bg-violet-500"
            />
          </FadeIn>

          <FadeIn delay={400} direction="up">
            <InfoCard
              label="In Progress Tasks"
              value={addThousandsSeparator(
                dashboardData?.charts?.taskDistribution?.InProgress || 0
              )}
              color="bg-cyan-500"
            />
          </FadeIn>

          <FadeIn delay={500} direction="up">
            <InfoCard
              label="Completed Tasks"
              value={addThousandsSeparator(
                dashboardData?.charts?.taskDistribution?.Completed || 0
              )}
              color="bg-lime-500"
            />
          </FadeIn>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 md:my-6">
        <FadeIn delay={600} direction="left">
          <div>
            <div className="card hover-lift">
              <div className="flex items-center justify-between">
                <h5 className="font-medium text-gray-900 dark:text-white">Task Distribution</h5>
              </div>

              <CustomPieChart
                data={pieChartData}
                colors={COLORS}
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={700} direction="right">
          <div>
            <div className="card hover-lift">
              <div className="flex items-center justify-between">
                <h5 className="font-medium text-gray-900 dark:text-white">Task Priority Levels</h5>
              </div>

              <CustomBarChart
                data={barChartData}
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={800} direction="up">
          <div className="md:col-span-2">
            <div className="card hover-lift">
              <div className="flex items-center justify-between ">
                <h5 className="text-lg text-gray-900 dark:text-white">Recent Tasks</h5>

                <button className="card-btn hover-scale" onClick={onSeeMore}>
                  See All <LuArrowRight className="text-base" />
                </button>
              </div>

              <TaskListTable tableData={dashboardData?.recentTasks || []} />
            </div>
          </div>
        </FadeIn>
      </div>
      </PageTransition>
    </DashboardLayout>
  );
};

export default Dashboard;
