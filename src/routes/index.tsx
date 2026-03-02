import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUsers, createUser } from "@/functions/users";

export const Route = createFileRoute("/")({
  component: App,
  loader: async ({ context }) => {
    await context.queryClient.prefetchQuery({
      queryKey: ["users"],
      queryFn: getUsers,
    });
  },
});

function App() {
  const queryClient = useQueryClient();

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const handleCreateUser = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
        <div className="relative max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-6 mb-6">
            <img
              src="/tanstack-circle-logo.png"
              alt="TanStack Logo"
              className="w-24 h-24 md:w-32 md:h-32"
            />
            <h1 className="text-6xl md:text-7xl font-black text-white tracking-[-0.08em]">
              <span className="text-gray-300">TANSTACK</span>{" "}
              <span className="bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                START
              </span>
            </h1>
          </div>
          <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
            The framework for next generation AI applications
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
            Full-stack framework powered by TanStack Router for React and Solid.
            Build modern applications with server functions, streaming, and type
            safety.
          </p>
          <div className="flex flex-col items-center gap-4">
            <a
              href="https://tanstack.com/start"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-cyan-500/50"
            >
              Documentation
            </a>
            <p className="text-gray-400 text-sm mt-2">
              Begin your TanStack Start journey by editing{" "}
              <code className="px-2 py-1 bg-slate-700 rounded text-cyan-400">
                /src/routes/index.tsx
              </code>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 w-full mx-auto justify-center">
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">Users</h2>
          {Array.isArray(users) && users.length > 0 ? (
            <div className="overflow-x-auto bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                      Email
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-slate-700 hover:bg-slate-700/30 transition-colors"
                    >
                      <td className="px-6 py-3 text-sm text-gray-400">
                        {user.id}
                      </td>
                      <td className="px-6 py-3 text-sm text-white font-medium">
                        {user.name}
                      </td>
                      <td className="px-6 py-3 text-sm text-gray-400">
                        {user.email}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-b border-slate-700">
                    <td colSpan={3} className="px-6 py-4">
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const formData = new FormData(e.currentTarget);
                          handleCreateUser.mutate({
                            data: {
                              name: formData.get("name") as string,
                              email: formData.get("email") as string,
                            },
                          });
                          e.currentTarget.reset();
                        }}
                        className="flex gap-4"
                      >
                        <input
                          type="text"
                          name="name"
                          required
                          className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                          placeholder="Enter name"
                        />
                        <input
                          type="email"
                          name="email"
                          required
                          className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                          placeholder="Enter email"
                        />
                        <button
                          type="submit"
                          disabled={handleCreateUser.isPending}
                          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-700 text-white font-semibold rounded-lg transition-colors whitespace-nowrap"
                        >
                          {handleCreateUser.isPending
                            ? "Creating..."
                            : "Create"}
                        </button>
                      </form>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-400">No users found</p>
          )}
        </div>
      </section>
    </div>
  );
}
