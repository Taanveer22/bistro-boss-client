import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const AdminHome = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: statsData } = useQuery({
    queryKey: ["statsData"],
    queryFn: async () => {
      const res = await axiosSecure.get("/stats/admin");
      return res.data;
    },
  });

  console.log(statsData);

  return (
    <div>
      <div className="text-3xl font-medium mb-8">
        {user ? (
          <h1>Hi, Welcome {user?.displayName}</h1>
        ) : (
          <h1>Hi, Welcome Admin</h1>
        )}
      </div>

      <div className="stats stats-vertical lg:stats-horizontal shadow">
        <div className="stat">
          <div className="stat-title">Revenue</div>
          <div className="stat-value">{statsData?.revenue}</div>
          <div className="stat-desc">↗︎ 400 (22%)</div>
        </div>

        <div className="stat">
          <div className="stat-title">Customers</div>
          <div className="stat-value">{statsData?.usersCount}</div>
          <div className="stat-desc">↗︎ 400 (22%)</div>
        </div>

        <div className="stat">
          <div className="stat-title">Products</div>
          <div className="stat-value">{statsData?.menusCount}</div>
          <div className="stat-desc">↘︎ 90 (14%)</div>
        </div>

        <div className="stat">
          <div className="stat-title">Orders</div>
          <div className="stat-value">{statsData?.paymentsCount}</div>
          <div className="stat-desc">↘︎ 90 (14%)</div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
